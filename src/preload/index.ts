import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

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

// Custom APIs for renderer
const api = {
  selectVideoFile: (): Promise<string | null> => ipcRenderer.invoke('select-video-file'),
  processVideo: (
    inputSource: string,
    isUrl: boolean,
    numClips: number,
    clipDuration: number
  ): Promise<ProcessVideoResult> =>
    ipcRenderer.invoke('process-video', inputSource, isUrl, numClips, clipDuration),
  onProgressUpdate: (callback: (progress: ProcessingProgress) => void): (() => void) => {
    ipcRenderer.send('request-progress-updates')
    const listener = (_event: Electron.IpcRendererEvent, progress: ProcessingProgress): void => {
      callback(progress)
    }
    ipcRenderer.on('video-processing-progress', listener)
    return () => {
      ipcRenderer.removeListener('video-processing-progress', listener)
    }
  },
  openClipsFolder: (clipPath: string): Promise<string> =>
    ipcRenderer.invoke('open-clips-folder', clipPath)
}

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}
