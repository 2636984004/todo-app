const { app, BrowserWindow, ipcMain } = require('electron')
const path = require('path')
const fs = require('fs')

const isDev = process.env.NODE_ENV === 'development'
const tasksFile = path.join(app.getPath('userData'), 'tasks.json')

function readTasks() {
  try {
    return JSON.parse(fs.readFileSync(tasksFile, 'utf-8'))
  } catch {
    return []
  }
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 700,
    minWidth: 700,
    minHeight: 500,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    },
    titleBarStyle: 'hiddenInset',
    title: '待办清单'
  })

  if (isDev) {
    win.loadURL('http://localhost:5173')
  } else {
    win.loadFile(path.join(__dirname, '../dist/index.html'))
  }
}

app.whenReady().then(createWindow)
app.on('window-all-closed', () => process.platform !== 'darwin' && app.quit())
app.on('activate', () => BrowserWindow.getAllWindows().length === 0 && createWindow())

ipcMain.handle('get-tasks', () => readTasks())
ipcMain.handle('save-tasks', (_, tasks) => {
  fs.writeFileSync(tasksFile, JSON.stringify(tasks, null, 2))
})
