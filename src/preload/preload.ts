import { electronAPI } from '@electron-toolkit/preload'
import { contextBridge, ipcRenderer } from 'electron'

const api = {
  selectVideoFile: (): Promise<string | null> => ipcRenderer.invoke('select-video-file'),
  notify: (): Promise<void> => ipcRenderer.invoke('notify'),
  startWork: (sourcePath: string): Promise<boolean> => ipcRenderer.invoke('start-work', sourcePath)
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
