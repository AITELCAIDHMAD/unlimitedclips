import { ElectronAPI } from '@electron-toolkit/preload'

declare global {
  interface Window {
    electron: ElectronAPI
    api: {
      notify: () => Promise<void>
      selectVideoFile: () => Promise<string | null>
      startWork: (sourcePath: string) => Promise<string>
      downloadVideo: (sourcePath: string) => Promise<boolean>
      downloadMultipleVideos: (filePaths: string[]) => Promise<string | null>
    }
  }
}
