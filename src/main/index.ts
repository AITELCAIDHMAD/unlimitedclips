import { app, shell, BrowserWindow, ipcMain, dialog } from 'electron'
import { join } from 'path'
import icon from '../../resources/icon.png?asset'
import { videoProcessor } from './videoProcessor'

function createWindow(): void {
  const isDev = !app.isPackaged
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 900,
    height: 670,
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
    async (
      _event,
      inputSource: string,
      isUrl: boolean,
      numClips: number,
      clipDuration: number
    ) => {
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
}
