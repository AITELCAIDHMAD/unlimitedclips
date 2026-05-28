import { dialog, ipcMain } from 'electron'
import fs from 'fs/promises'
import path from 'path'

export function setupDownloadVideoHandler(): void {
  ipcMain.handle('download-video', async (_, sourcePath) => {
    return await downloadVideo(sourcePath)
  })

  // multiple files
  ipcMain.handle('download-multiple-videos', async (_, filePaths) => {
    return await downloadMultipleVideos(filePaths)
  })
}

export async function downloadVideo(sourcePath: string): Promise<boolean> {
  const result = await dialog.showSaveDialog({
    defaultPath: path.basename(sourcePath)
  })

  if (result.canceled) {
    return false
  }

  await fs.copyFile(sourcePath, result.filePath)

  return true
}

export async function downloadMultipleVideos(filePaths: string[]): Promise<string | null> {
  const result = await dialog.showOpenDialog({
    properties: ['openDirectory']
  })

  if (result.canceled) {
    return ''
  }

  const destinationFolder = result.filePaths[0]

  for (const filePath of filePaths) {
    const fileName = path.basename(filePath)

    const destination = path.join(destinationFolder, fileName)

    await fs.copyFile(filePath, destination)
  }

  return destinationFolder
}
