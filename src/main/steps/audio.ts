import ffmpeg from 'fluent-ffmpeg'
import fs from 'fs/promises'
import path from 'path'

// If ffmpeg binary is bundled with Electron:
// import ffmpegPath from 'ffmpeg-static'
// ffmpeg.setFfmpegPath(ffmpegPath as string)

async function extractAudio(inputPath: string, outputPath: string): Promise<void> {
  return new Promise((resolve, reject) => {
    ffmpeg(inputPath)
      .noVideo()
      .audioCodec('libmp3lame')
      .format('mp3')
      .on('end', () => resolve())
      .on('error', reject)
      .save(outputPath)
  })
}

export async function getAudios(clipsFolder: string): Promise<string> {
  const audioFolder = path.join(clipsFolder, 'audio')

  // Create audio folder if it doesn't exist
  await fs.mkdir(audioFolder, { recursive: true })

  const files = await fs.readdir(clipsFolder)

  const videoExtensions = ['.mp4', '.mov', '.mkv', '.avi', '.webm']

  const videoFiles = files.filter((file) =>
    videoExtensions.includes(path.extname(file).toLowerCase())
  )

  for (const file of videoFiles) {
    const inputPath = path.join(clipsFolder, file)

    const outputFileName = path.basename(file, path.extname(file)) + '.mp3'

    const outputPath = path.join(audioFolder, outputFileName)

    await extractAudio(inputPath, outputPath)
  }

  return audioFolder
}
