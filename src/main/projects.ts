const { app, ipcMain } = require('electron')
const path = require('path')
const fs = require('fs')

export interface ProjectType {
  name: string
  type: 'folder' | 'file'
  size: number
  createdAt: Date
  updatedAt: Date
  path: string
}

export function setupListProjectsHandler(): void {
  ipcMain.handle('list-projects', async () => {
    return await getSafeFolderFiles()
  })

  ipcMain.handle('list-directory', async (_, dirPath: string) => {
    return await listDirectory(dirPath)
  })

  ipcMain.handle('read-file', async (_, filePath: string) => {
    return await readFile(filePath)
  })
}

export async function getSafeFolderFiles(): Promise<ProjectType[]> {
  const SAFE_FOLDER = app.getPath('userData') + '/projects'

  const items = fs.readdirSync(SAFE_FOLDER)

  return items
    .map((item) => {
      const fullPath = path.join(SAFE_FOLDER, item)
      const stats = fs.statSync(fullPath)

      return {
        name: item,
        type: stats.isDirectory() ? 'folder' : 'file',
        size: stats.size,
        createdAt: stats.birthtime,
        updatedAt: stats.mtime,
        path: fullPath
      }
    })
    .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
}

export async function listDirectory(dirPath: string): Promise<ProjectType[]> {
  const items = fs.readdirSync(dirPath)

  return items.map((item) => {
    const fullPath = path.join(dirPath, item)
    const stats = fs.statSync(fullPath)

    return {
      name: item,
      type: stats.isDirectory() ? 'folder' : 'file',
      size: stats.size,
      createdAt: stats.birthtime,
      updatedAt: stats.mtime,
      path: fullPath
    }
  })
}

export async function readFile(filePath: string): Promise<string> {
  return fs.readFileSync(filePath, 'utf-8')
}
