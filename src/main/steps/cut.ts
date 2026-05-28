import ffmpegPath from '@ffmpeg-installer/ffmpeg'
import ffmpeg from 'fluent-ffmpeg'
import fs from 'fs'
import path from 'path'

ffmpeg.setFfmpegPath(ffmpegPath.path)

function getVideoDuration(input: string): Promise<number> {
  return new Promise((resolve, reject) => {
    ffmpeg.ffprobe(input, (err, metadata) => {
      if (err) return reject(err)

      resolve(Number(metadata.format.duration))
    })
  })
}

function createClip(
  input: string,
  output: string,
  startTime: number,
  duration: number
): Promise<void> {
  return new Promise((resolve, reject) => {
    ffmpeg(input)
      .setStartTime(startTime)
      .setDuration(duration)
      .outputOptions('-c copy') // fast mode
      .on('end', resolve)
      .on('error', reject)
      .save(output)
  })
}

export async function generateRandomClips(
  videoPath: string,
  outputDir: string,
  numClips: number,
  clipDuration: number
): Promise<string> {
  // create clips folder if it doesn't exist
  const clipsFolder = path.join(outputDir, 'clips')

  if (!fs.existsSync(clipsFolder)) {
    fs.mkdirSync(clipsFolder, { recursive: true })
  }

  const duration = await getVideoDuration(videoPath)

  const maxStart = duration - clipDuration

  const jobs: Promise<void>[] = []

  for (let i = 0; i < numClips; i++) {
    const randomStart = Math.floor(Math.random() * maxStart)

    const output = path.join(clipsFolder, `clip_${i + 1}.mp4`)

    console.log(
      `Creating clip ${i + 1} at ${randomStart}s videoPath: ${videoPath} output: ${output}, duration: ${clipDuration}`
    )

    jobs.push(createClip(videoPath, output, randomStart, clipDuration))
  }

  await Promise.all(jobs)

  console.log('All clips generated')

  return clipsFolder
}
