// register ipc handler
import { ipcMain } from 'electron'
import { copyFileToAppStorage } from './copyVideo'
import { generateRandomClips } from './cut'

export function setupStartWorkHandler(): void {
  ipcMain.handle('start-work', async (_, sourcePath: string) => {
    return await startWork(sourcePath)
  })
}

export async function startWork(sourcePath: string): Promise<string> {
  console.log('startWork has been started')

  // step 1: copy video to app storage
  const { videoPath, projectFolderPath } = copyFileToAppStorage(sourcePath)

  // step 2: cut video into random clips224
  const clipsFolder = await generateRandomClips(videoPath, projectFolderPath, 5, 30)

  return clipsFolder
}
