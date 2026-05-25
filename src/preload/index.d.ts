import { ElectronAPI } from '@electron-toolkit/preload'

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

interface ProcessVideoResult {
  success: boolean
  clips?: ClipInfo[]
  error?: string
}

interface VideoAPI {
  selectVideoFile: () => Promise<string | null>
  processVideo: (
    inputSource: string,
    isUrl: boolean,
    numClips: number,
    clipDuration: number
  ) => Promise<ProcessVideoResult>
  onProgressUpdate: (callback: (progress: ProcessingProgress) => void) => () => void
  openClipsFolder: (clipPath: string) => Promise<string>
}

declare global {
  interface Window {
    electron: ElectronAPI
    api: VideoAPI
  }
}
