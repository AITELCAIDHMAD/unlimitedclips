import { app, BrowserWindow, dialog, ipcMain, screen, shell } from 'electron'
import path, { join } from 'path'
import icon from '../../resources/icon.png?asset'
import './autoUpdate'
import { setupListProjectsHandler } from './projects'
import { setupChatHandler } from './steps/LLM'
import { setupNotifyHandler } from './steps/notify'
import { setupStartWorkHandler } from './steps/startWork'

// name the process
app.setName('Unlimited Clips')

process.title = 'Unlimited Clips'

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
    icon: path.join(__dirname, '../../resources/icon.png'),
    webPreferences: {
      preload: join(__dirname, '../preload/preload.js'),
      sandbox: false,
      webSecurity: false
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

  // setup handlers
  setupNotifyHandler()
  setupStartWorkHandler()
  setupListProjectsHandler()
  setupChatHandler()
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
