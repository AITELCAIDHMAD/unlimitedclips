import ffmpeg from 'fluent-ffmpeg'
import ffmpegPath from '@ffmpeg-installer/ffmpeg'
import { promises as fs } from 'fs'
import path from 'path'
import axios from 'axios'
import { app } from 'electron'

ffmpeg.setFfmpegPath(ffmpegPath.path)

interface VideoMetadata {
  duration: number
  width: number
  height: number
}

interface ClipInfo {
  clipNumber: number
  startTime: number
  duration: number
  outputPath: string
}

interface ProcessingProgress {
  stage: 'downloading' | 'analyzing' | 'clipping' | 'complete' | 'error'
  message: string
  progress?: number
  clips?: ClipInfo[]
  error?: string
}

export class VideoProcessor {
  private progressCallback?: (progress: ProcessingProgress) => void

  setProgressCallback(callback: (progress: ProcessingProgress) => void): void {
    this.progressCallback = callback
  }

  private emitProgress(progress: ProcessingProgress): void {
    if (this.progressCallback) {
      this.progressCallback(progress)
    }
  }

  async downloadVideo(url: string, outputPath: string): Promise<void> {
    this.emitProgress({
      stage: 'downloading',
      message: 'Downloading video from URL...',
      progress: 0
    })

    const response = await axios({
      method: 'get',
      url: url,
      responseType: 'stream'
    })

    const totalLength = typeof response.headers['content-length'] === 'string' 
      ? parseInt(response.headers['content-length']) 
      : 0
    let downloadedLength = 0

    const writer = require('fs').createWriteStream(outputPath)

    response.data.on('data', (chunk: Buffer) => {
      downloadedLength += chunk.length
      const progress = totalLength ? (downloadedLength / totalLength) * 100 : 0
      this.emitProgress({
        stage: 'downloading',
        message: `Downloading video... ${progress.toFixed(1)}%`,
        progress
      })
    })

    response.data.pipe(writer)

    return new Promise((resolve, reject) => {
      writer.on('finish', resolve)
      writer.on('error', reject)
    })
  }

  async getVideoMetadata(videoPath: string): Promise<VideoMetadata> {
    return new Promise((resolve, reject) => {
      ffmpeg.ffprobe(videoPath, (err, metadata) => {
        if (err) {
          reject(err)
          return
        }

        const videoStream = metadata.streams.find((s) => s.codec_type === 'video')
        if (!videoStream) {
          reject(new Error('No video stream found'))
          return
        }

        resolve({
          duration: metadata.format.duration || 0,
          width: videoStream.width || 0,
          height: videoStream.height || 0
        })
      })
    })
  }

  async createClip(
    inputPath: string,
    outputPath: string,
    startTime: number,
    duration: number
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      ffmpeg(inputPath)
        .setStartTime(startTime)
        .setDuration(duration)
        .output(outputPath)
        .on('end', () => resolve())
        .on('error', (err) => reject(err))
        .run()
    })
  }

  generateRandomClips(videoDuration: number, numClips: number, clipDuration: number): number[] {
    const clips: number[] = []
    const maxStartTime = Math.max(0, videoDuration - clipDuration)

    for (let i = 0; i < numClips; i++) {
      const startTime = Math.random() * maxStartTime
      clips.push(startTime)
    }

    return clips.sort((a, b) => a - b)
  }

  async processVideo(
    inputSource: string,
    isUrl: boolean,
    numClips: number = 5,
    clipDuration: number = 10
  ): Promise<ClipInfo[]> {
    try {
      // Create temp directory for clips
      const userDataPath = app.getPath('userData')
      const tempDir = path.join(userDataPath, 'temp_clips')
      await fs.mkdir(tempDir, { recursive: true })

      let videoPath = inputSource

      // Download video if URL
      if (isUrl) {
        this.emitProgress({
          stage: 'downloading',
          message: 'Starting download...',
          progress: 0
        })

        const videoFileName = `temp_video_${Date.now()}.mp4`
        videoPath = path.join(tempDir, videoFileName)
        await this.downloadVideo(inputSource, videoPath)
      }

      // Analyze video
      this.emitProgress({
        stage: 'analyzing',
        message: 'Analyzing video metadata...'
      })

      const metadata = await this.getVideoMetadata(videoPath)

      if (metadata.duration < clipDuration) {
        throw new Error(
          `Video duration (${metadata.duration}s) is shorter than clip duration (${clipDuration}s)`
        )
      }

      // Generate random clip start times
      const clipStartTimes = this.generateRandomClips(metadata.duration, numClips, clipDuration)

      // Create clips
      const clipInfos: ClipInfo[] = []
      const outputDir = path.join(userDataPath, 'clips', `session_${Date.now()}`)
      await fs.mkdir(outputDir, { recursive: true })

      for (let i = 0; i < clipStartTimes.length; i++) {
        const startTime = clipStartTimes[i]
        const outputFileName = `clip_${i + 1}_${Math.floor(startTime)}s.mp4`
        const outputPath = path.join(outputDir, outputFileName)

        this.emitProgress({
          stage: 'clipping',
          message: `Creating clip ${i + 1} of ${numClips}...`,
          progress: ((i + 1) / numClips) * 100
        })

        await this.createClip(videoPath, outputPath, startTime, clipDuration)

        clipInfos.push({
          clipNumber: i + 1,
          startTime,
          duration: clipDuration,
          outputPath
        })
      }

      // Clean up downloaded video if it was from URL
      if (isUrl) {
        await fs.unlink(videoPath).catch(() => {})
      }

      this.emitProgress({
        stage: 'complete',
        message: `Successfully created ${numClips} clips!`,
        progress: 100,
        clips: clipInfos
      })

      return clipInfos
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred'
      this.emitProgress({
        stage: 'error',
        message: 'Error processing video',
        error: errorMessage
      })
      throw error
    }
  }
}

export const videoProcessor = new VideoProcessor()
