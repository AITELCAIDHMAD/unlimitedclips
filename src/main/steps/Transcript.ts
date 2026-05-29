import { spawn } from 'child_process'
import fs from 'fs/promises'
import path from 'path'

const FPS = 30

function getBinaryPath(): string {
  if (process.platform === 'darwin') {
    return path.join(__dirname, '../../resources/whisper/mac/whisper-cli')
  }
  if (process.platform === 'win32') {
    return path.join(__dirname, '../../resources/whisper/window/whisper-cli.exe')
  }
  throw new Error(`Unsupported platform: ${process.platform}`)
}

function getModelPath(): string {
  return path.join(__dirname, '../../resources/whisper/models/ggml-large-v3-turbo.bin')
}

function millisecondsToFrames(ms: number): number {
  return Math.floor((ms / 1000) * FPS)
}

interface WhisperTranscription {
  timestamps: {
    from: string
    to: string
  }
  offsets: {
    from: number
    to: number
  }
  text: string
}

interface WhisperOutput {
  transcription: WhisperTranscription[]
}

interface TransformedSegment {
  text: string
  startFrame: number
  endFrame: number
}

function transformWhisperOutput(whisperJson: WhisperOutput): TransformedSegment[] {
  const result: TransformedSegment[] = []

  for (const seg of whisperJson.transcription) {
    const text = seg.text.trim()
    if (!text) continue

    const words = text.split(/\s+/).filter(Boolean)
    if (words.length === 0) continue

    const start = millisecondsToFrames(seg.offsets.from)
    const end = millisecondsToFrames(seg.offsets.to)
    const duration = Math.max(1, end - start)

    // split into 1–3 word chunks
    const chunks: string[][] = []
    for (let i = 0; i < words.length; i += 3) {
      chunks.push(words.slice(i, i + 3))
    }

    // distribute time proportionally per word (NOT per chunk)
    const framesPerWord = duration / words.length

    let currentFrame = start
    const overlap = 2

    for (const chunk of chunks) {
      const chunkFrames = framesPerWord * chunk.length

      const startFrame = currentFrame
      const endFrame = startFrame + chunkFrames

      result.push({
        text: chunk.join(' '),
        startFrame: Math.round(startFrame),
        endFrame: Math.round(endFrame)
      })

      currentFrame = endFrame - overlap
    }
  }

  return result
}

async function transcribeAudioFile(
  audioPath: string,
  outputPath: string,
  binaryPath: string,
  modelPath: string
): Promise<void> {
  return new Promise((resolve, reject) => {
    console.log('transcribeAudioFile has been started', {
      audioPath,
      outputPath,
      binaryPath,
      modelPath
    })

    const args = [
      '-m',
      modelPath,
      '-f',
      audioPath,
      '-l',
      'en',

      '--beam-size',
      '8', // or 10 if you can afford slower inference
      '--temperature',
      '0',

      // IMPORTANT: keep fallback enabled (default behavior)
      // so DO NOT use --no-fallback

      '--output-json',
      '-of',
      outputPath.replace('.json', '')
    ]

    const whisperProcess = spawn(binaryPath, args)

    let stderr = ''

    whisperProcess.stderr.on('data', (data) => {
      stderr += data.toString()
    })

    whisperProcess.on('close', (code) => {
      if (code === 0) {
        resolve()
      } else {
        reject(new Error(`Whisper process exited with code ${code}: ${stderr}`))
      }
    })

    whisperProcess.on('error', (err) => {
      reject(new Error(`Failed to start whisper process: ${err.message}`))
    })
  })
}

export async function transcribeClips(audiosFolder: string): Promise<string> {
  console.log('transcribeClips has been started')
  const transcriptsFolder = path.join(audiosFolder, '..', 'transcripts')

  await fs.mkdir(transcriptsFolder, { recursive: true })

  const binaryPath = getBinaryPath()
  const modelPath = getModelPath()

  const files = await fs.readdir(audiosFolder)

  const wavFiles = files.filter((file) => path.extname(file).toLowerCase() === '.wav')

  for (const wavFile of wavFiles) {
    const audioPath = path.join(audiosFolder, wavFile)

    const transcriptFileName = path.basename(wavFile, '.wav') + '.json'
    const transcriptPath = path.join(transcriptsFolder, transcriptFileName)

    // Generate raw Whisper output
    await transcribeAudioFile(audioPath, transcriptPath, binaryPath, modelPath)

    // Read the generated JSON
    const rawJson = await fs.readFile(transcriptPath, 'utf-8')
    const whisperOutput: WhisperOutput = JSON.parse(rawJson)

    // Transform to desired format
    const transformedSegments = transformWhisperOutput(whisperOutput)

    // Save transformed output
    await fs.writeFile(transcriptPath, JSON.stringify(transformedSegments, null, 2), 'utf-8')
  }

  console.log('transcribeClips has been finished')

  return transcriptsFolder
}
