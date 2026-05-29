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
      // Best Whisper-compatible format
      .audioCodec('pcm_s16le') // 16-bit PCM
      .audioFrequency(16000) // 16 kHz
      .audioChannels(1) // mono
      .format('wav')
      .on('end', () => resolve())
      .on('error', reject)
      .save(outputPath)
  })
}

export async function getAudios(clipsFolder: string): Promise<string> {
  console.log('getAudios has been started')
  const audioFolder = path.join(clipsFolder, '..', 'audios')

  // Create audio folder if it doesn't exist
  await fs.mkdir(audioFolder, { recursive: true })

  const files = await fs.readdir(clipsFolder)

  const videoExtensions = ['.mp4', '.mov', '.mkv', '.avi', '.webm']

  const videoFiles = files.filter((file) =>
    videoExtensions.includes(path.extname(file).toLowerCase())
  )

  for (const file of videoFiles) {
    const inputPath = path.join(clipsFolder, file)

    const outputFileName = path.basename(file, path.extname(file)) + '.wav'

    const outputPath = path.join(audioFolder, outputFileName)

    await extractAudio(inputPath, outputPath)
  }

  console.log('getAudios has been finished')

  return audioFolder
}
