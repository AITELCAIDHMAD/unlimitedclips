import ffmpeg from 'fluent-ffmpeg'
import fs from 'fs/promises'
import path from 'path'

const FPS = 30

interface CaptionSegment {
  text: string
  startFrame: number
  endFrame: number
}

function framesToAssTime(frame: number): string {
  const totalSeconds = frame / FPS

  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = Math.floor(totalSeconds % 60)

  const centiseconds = Math.floor((totalSeconds - Math.floor(totalSeconds)) * 100)

  return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(
    2,
    '0'
  )}.${String(centiseconds).padStart(2, '0')}`
}

function escapeAssText(text: string): string {
  return text.replace(/{/g, '\\{').replace(/}/g, '\\}').replace(/\n/g, ' ')
}

function generateAss(captions: CaptionSegment[]): string {
  const header = `
[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Default,Arial,120,&H00FFFFFF,&H000000FF,&H00000000,&H0000FFFF,1,0,0,0,100,100,0,0,1,5,0,2,80,80,220,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
`

  const events = captions
    .map((caption) => {
      const start = framesToAssTime(caption.startFrame)

      const end = framesToAssTime(caption.endFrame)

      return `Dialogue: 0,${start},${end},Default,,0,0,0,,${escapeAssText(caption.text.toUpperCase())}`
    })
    .join('\n')

  return `${header}\n${events}`
}

function escapeFilterPath(filePath: string): string {
  return filePath.replace(/\\/g, '/').replace(/:/g, '\\:').replace(/'/g, "\\'")
}

function burnSubtitles(videoPath: string, assPath: string, outputPath: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const escapedAssPath = escapeFilterPath(assPath)

    console.log(`Running ffmpeg to burn subtitles: ${videoPath} -> ${outputPath}`)

    ffmpeg(videoPath)
      .videoFilters(`subtitles=filename='${escapedAssPath}'`)
      .videoCodec('libx264')
      .outputOptions(['-preset', 'fast', '-crf', '18'])
      .audioCodec('copy')
      .output(outputPath)
      .on('start', (commandLine) => {
        console.log('FFmpeg command:', commandLine)
      })
      .on('progress', (progress) => {
        if (progress.percent) {
          console.log(`Processing: ${progress.percent.toFixed(1)}% done`)
        }
      })
      .on('stderr', (stderrLine) => {
        console.log(stderrLine)
      })
      .on('error', (err) => {
        reject(new Error(`FFmpeg failed: ${err.message}`))
      })
      .on('end', () => {
        console.log('FFmpeg processing finished successfully')
        resolve()
      })
      .run()
  })
}

export async function generateCaptions(
  transcriptsFolder: string,
  clipsFolder: string
): Promise<string> {
  console.log('generateCaptions has been started')

  const outputFolder = path.join(clipsFolder, '..', 'captioned')

  const assFolder = path.join(clipsFolder, '..', 'ass')

  await fs.mkdir(outputFolder, {
    recursive: true
  })

  await fs.mkdir(assFolder, {
    recursive: true
  })

  const transcriptFiles = (await fs.readdir(transcriptsFolder)).filter((f) => f.endsWith('.json'))

  for (const file of transcriptFiles) {
    const base = path.basename(file, '.json')

    console.log(`Processing ${base}`)

    const transcriptPath = path.join(transcriptsFolder, file)

    const videoPath = path.join(clipsFolder, `${base}.mp4`)

    const outputPath = path.join(outputFolder, `${base}.mp4`)

    const assPath = path.join(assFolder, `${base}.ass`)

    // Ensure video exists
    const stat = await fs.stat(videoPath)

    if (!stat.isFile()) {
      throw new Error(`Video does not exist: ${videoPath}`)
    }

    // Read captions
    const captions: CaptionSegment[] = JSON.parse(await fs.readFile(transcriptPath, 'utf-8'))

    // Generate ASS file
    const assContent = generateAss(captions)

    await fs.writeFile(assPath, assContent, 'utf-8')

    console.log(`Generated ASS: ${assPath}`)

    // Burn subtitles
    await burnSubtitles(videoPath, assPath, outputPath)

    console.log(`✅ Rendered: ${outputPath}`)
  }

  console.log('generateCaptions has been finished')

  return outputFolder
}
