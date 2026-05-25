const { app, BrowserWindow } = require('electron')

console.log('Electron app:', app)
console.log('App is packaged:', app.isPackaged)

app.whenReady().then(() => {
  console.log('App ready!')
  const win = new BrowserWindow({ width: 800, height: 600 })
  win.loadURL('about:blank')
})

app.on('window-all-closed', () => {
  app.quit()
})
