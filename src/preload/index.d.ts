import { ElectronAPI } from '@electron-toolkit/preload'
import { ProjectType } from '@main/projects'

declare global {
  interface Window {
    electron: ElectronAPI
    api: {
      notify: () => Promise<void>
      selectVideoFile: () => Promise<string | null>
      startWork: (sourcePath: string, from: 'url' | 'file') => Promise<string>
      downloadVideo: (sourcePath: string) => Promise<boolean>
      downloadMultipleVideos: (filePaths: string[]) => Promise<string | null>
      listProjects: () => Promise<ProjectType[]>
      listDirectory: (dirPath: string) => Promise<ProjectType[]>
      readFile: (filePath: string) => Promise<string>
      chat: (message: string) => Promise<string>
    }
  }
}
