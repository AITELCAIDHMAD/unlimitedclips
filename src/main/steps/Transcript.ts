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
  return path.join(__dirname, '../../resources/whisper/models/ggml-large-v3-turbo-q8_0.bin')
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
  return whisperJson.transcription
    .filter((segment) => segment.text.trim().length > 0)
    .map((segment) => ({
      text: segment.text.trim(),
      startFrame: millisecondsToFrames(segment.offsets.from),
      endFrame: millisecondsToFrames(segment.offsets.to)
    }))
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
      '5',

      '--best-of',
      '5',

      '--temperature',
      '0',

      '--no-fallback',

      '--max-len',
      '1',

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
