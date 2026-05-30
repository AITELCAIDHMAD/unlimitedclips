import { electronAPI } from '@electron-toolkit/preload'
import { contextBridge, ipcRenderer } from 'electron'

const api = {
  selectVideoFile: (): Promise<string | null> => ipcRenderer.invoke('select-video-file'),
  notify: (): Promise<void> => ipcRenderer.invoke('notify'),
  startWork: (sourcePath: string, from: 'url' | 'file'): Promise<string> =>
    ipcRenderer.invoke('start-work', sourcePath, from),
  downloadVideo: (sourcePath: string): Promise<boolean> =>
    ipcRenderer.invoke('download-video', sourcePath),
  downloadMultipleVideos: (filePaths: string[]): Promise<string | null> =>
    ipcRenderer.invoke('download-multiple-videos', filePaths),
  listProjects: (): Promise<any[]> => ipcRenderer.invoke('list-projects'),
  listDirectory: (dirPath: string): Promise<any[]> => ipcRenderer.invoke('list-directory', dirPath),
  readFile: (filePath: string): Promise<string> => ipcRenderer.invoke('read-file', filePath),
  chat: (message: string): Promise<string> => ipcRenderer.invoke('chat', message)
}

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
