import { app, BrowserWindow, dialog, ipcMain, screen, shell } from 'electron'
import { join } from 'path'
import icon from '../../resources/icon.png?asset'
import { videoProcessor } from './videoProcessor'

function createWindow(): void {
  const isDev = !app.isPackaged

  const { width, height } = screen?.getPrimaryDisplay()?.workAreaSize || { width: 900, height: 670 }

  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: width,
    height: height,
    show: false,
    autoHideMenuBar: true,
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  // HMR for renderer base on electron-vite cli.
  // Load the remote URL for development or the local html file for production.
  if (isDev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
    mainWindow.webContents.openDevTools()
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  // Set app user model id for windows
  if (process.platform === 'win32') {
    app.setAppUserModelId('com.electron.unlimitedclips')
  }

  // IPC test
  ipcMain.on('ping', () => console.log('pong'))

  // Dialog handler for file selection
  ipcMain.handle('dialog:openFile', async (_event, options) => {
    return await dialog.showOpenDialog(options)
  })

  // Video processing IPC handlers
  setupVideoProcessingHandlers()

  createWindow()

  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

// Video processing IPC handlers
function setupVideoProcessingHandlers(): void {
  // Handle video file selection
  ipcMain.handle('select-video-file', async () => {
    const result = await dialog.showOpenDialog({
      properties: ['openFile'],
      filters: [
        {
          name: 'Videos',
          extensions: ['mp4', 'avi', 'mov', 'mkv', 'webm', 'flv', 'wmv', 'm4v']
        }
      ]
    })

    if (result.canceled || result.filePaths.length === 0) {
      return null
    }

    return result.filePaths[0]
  })

  // Handle video processing
  ipcMain.handle(
    'process-video',
    async (_event, inputSource: string, isUrl: boolean, numClips: number, clipDuration: number) => {
      try {
        const clips = await videoProcessor.processVideo(inputSource, isUrl, numClips, clipDuration)
        return { success: true, clips }
      } catch (error) {
        return {
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error'
        }
      }
    }
  )

  // Handle progress updates
  ipcMain.on('request-progress-updates', (event) => {
    videoProcessor.setProgressCallback((progress) => {
      event.sender.send('video-processing-progress', progress)
    })
  })

  // Handle opening output folder
  ipcMain.handle('open-clips-folder', async (_event, clipPath: string) => {
    const { dirname } = await import('path')
    const folder = dirname(clipPath)
    shell.showItemInFolder(clipPath)
    return folder
  })

  // Handle video download
  ipcMain.handle('download:video', async (_event, { sourcePath, filename }) => {
    try {
      const { dialog } = await import('electron')
      const fs = await import('fs/promises')
      
      // Ask user where to save the file
      const result = await dialog.showSaveDialog({
        title: 'Save Video',
        defaultPath: filename,
        filters: [
          { name: 'Video Files', extensions: ['mp4'] },
          { name: 'All Files', extensions: ['*'] }
        ]
      })

      if (result.canceled || !result.filePath) {
        return { success: false, message: 'Download canceled' }
      }

      // Copy the file to the selected location
      await fs.copyFile(sourcePath, result.filePath)
      
      return { success: true, path: result.filePath }
    } catch (error) {
      console.error('Error downloading video:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      }
    }
  })

  // Handle downloading all videos
  ipcMain.handle('download:allVideos', async (_event, { clips }) => {
    try {
      const { dialog } = await import('electron')
      const fs = await import('fs/promises')
      const path = await import('path')
      
      // Ask user to select a folder
      const result = await dialog.showOpenDialog({
        title: 'Select Folder to Save All Clips',
        properties: ['openDirectory', 'createDirectory']
      })

      if (result.canceled || result.filePaths.length === 0) {
        return { success: false, message: 'Download canceled' }
      }

      const destinationFolder = result.filePaths[0]
      const downloadedFiles: string[] = []

      // Copy all clips to the selected folder
      for (let i = 0; i < clips.length; i++) {
        const clipPath = clips[i]
        const filename = `clip-${i + 1}${path.extname(clipPath)}`
        const destinationPath = path.join(destinationFolder, filename)
        
        await fs.copyFile(clipPath, destinationPath)
        downloadedFiles.push(destinationPath)
      }

      // Show the folder in file explorer
      shell.showItemInFolder(downloadedFiles[0])
      
      return { 
        success: true, 
        folder: destinationFolder,
        filesDownloaded: downloadedFiles.length 
      }
    } catch (error) {
      console.error('Error downloading all videos:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      }
    }
  })
}
