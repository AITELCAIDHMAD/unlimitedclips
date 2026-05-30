import { app } from 'electron'
import log from 'electron-log'
import { autoUpdater } from 'electron-updater'

autoUpdater.logger = log
autoUpdater.logger.info('Logger initialized')

app.whenReady().then(() => {
  autoUpdater.checkForUpdatesAndNotify()
})

autoUpdater.on('update-available', () => {
  console.log('Update available')
})

autoUpdater.on('update-downloaded', () => {
  console.log('Update downloaded; will install now')
  autoUpdater.quitAndInstall()
})
