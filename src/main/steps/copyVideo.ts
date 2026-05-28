import { app, ipcMain } from 'electron'
import fs from 'fs'
import path from 'path'

export function copyFileToAppStorage(sourcePath: string): {
  videoPath: string
  projectFolderPath: string
} {
  console.log('copyFileToAppStorage has started', sourcePath)
  const userDataPath = app.getPath('userData')

  // create uploads folder
  const uploadsDir = path.join(userDataPath, 'projects')

  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true })
  }

  // keep original filename
  const fileName = path.basename(sourcePath)

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-')

  // create project folder
  const projectFolder = path.join(uploadsDir, `${timestamp}_${fileName}`)
  if (!fs.existsSync(projectFolder)) {
    fs.mkdirSync(projectFolder, { recursive: true })
  }

  // create destination path
  const destinationPath = path.join(projectFolder, fileName)

  // copy file
  fs.copyFileSync(sourcePath, destinationPath)

  console.log('copyFileToAppStorage', {
    sourcePath,
    destinationPath,
    projectFolder,
    uploadsDir,
    userDataPath
  })

  return { videoPath: destinationPath, projectFolderPath: projectFolder }
}

ipcMain.handle('copy-file-to-app-storage', async (_, sourcePath: string) => {
  copyFileToAppStorage(sourcePath)
})
