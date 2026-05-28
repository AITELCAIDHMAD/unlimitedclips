import path from 'path'

const { ipcMain, Notification } = require('electron')

export function setupNotifyHandler(): void {
  ipcMain.handle('notify', async () => {
    new Notification({
      title: 'Unlimited Clips',
      body: 'Welcome to Unlimited Clips',
      icon: path.join(__dirname, '../../resources/icon.png')
    }).show()
  })
}
