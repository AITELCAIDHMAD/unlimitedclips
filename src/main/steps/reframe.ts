import ffmpegInstaller from '@ffmpeg-installer/ffmpeg'
import ffmpeg from 'fluent-ffmpeg'
import fs from 'fs'
import path from 'path'

ffmpeg.setFfmpegPath(ffmpegInstaller.path)

export async function reframeClips(clipsFolder: string): Promise<string> {
  const outputFolder = path.join(clipsFolder, '..', 'reframed')

  // create output folder
  if (!fs.existsSync(outputFolder)) {
    fs.mkdirSync(outputFolder)
  }

  const clips = fs.readdirSync(clipsFolder)

  const videoFiles = clips.filter((file) => /\.(mp4|mov|mkv|avi)$/i.test(file))

  for (const clip of videoFiles) {
    const inputPath = path.join(clipsFolder, clip)

    const outputPath = path.join(outputFolder, clip)

    await new Promise<void>((resolve, reject) => {
      ffmpeg(inputPath)
        .videoFilters('crop=ih*9/16:ih:(iw-ih*9/16)/2:0,scale=1080:1920')
        .outputOptions(['-c:v libx264', '-preset fast', '-crf 23', '-c:a aac'])
        .on('end', () => {
          console.log(`Done: ${clip}`)
          resolve()
        })
        .on('error', (err) => {
          console.error(`Error processing ${clip}`, err)
          reject(err)
        })
        .save(outputPath)
    })
  }

  return outputFolder
}
