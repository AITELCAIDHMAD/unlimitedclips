import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Dialog, DialogBody, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { ChevronRight, File, FileAudio, FileText, FileVideo, Folder, Home } from 'lucide-react'
import { useEffect, useState } from 'react'

interface ProjectType {
  name: string
  type: 'folder' | 'file'
  size: number
  createdAt: Date
  updatedAt: Date
  path: string
}

interface ProjectsPageProps { }

function ProjectsPage(_props: ProjectsPageProps): React.JSX.Element {
  const [currentPath, setCurrentPath] = useState<string | null>(null)
  const [items, setItems] = useState<ProjectType[]>([])
  const [pathHistory, setPathHistory] = useState<Array<{ name: string; path: string | null }>>([
    { name: 'Library', path: null }
  ])
  const [previewFile, setPreviewFile] = useState<ProjectType | null>(null)
  const [audioFile, setAudioFile] = useState<ProjectType | null>(null)
  const [assFile, setAssFile] = useState<ProjectType | null>(null)
  const [jsonFile, setJsonFile] = useState<ProjectType | null>(null)
  const [jsonContent, setJsonContent] = useState<string>('')
  const [assContent, setAssContent] = useState<string>('')
  useEffect(() => {
    loadDirectory(currentPath)
  }, [currentPath])

  useEffect(() => {
    if (jsonFile) {
      loadJsonContent(jsonFile.path)
    }
  }, [jsonFile])


  useEffect(() => {
    if (assFile) {
      loadAssContent(assFile.path)
    }
  }, [assFile])

  const loadJsonContent = async (path: string): Promise<void> => {
    try {
      const content = await window.api.readFile(path)
      const parsed = JSON.parse(content)
      setJsonContent(JSON.stringify(parsed, null, 2))
    } catch (error) {
      console.error('Error loading JSON file:', error)
      setJsonContent('Error loading JSON file')
    }
  }

  const loadAssContent = async (path: string): Promise<void> => {
    try {
      const content = await window.api.readFile(path)
      setAssContent(content)
    } catch (error) {
      console.error('Error loading ASS file:', error)
      setAssContent('Error loading ASS file')
    }
  }

  const loadDirectory = async (path: string | null): Promise<void> => {
    try {
      let files: ProjectType[]
      if (path === null) {
        files = await window.api.listProjects()
      } else {
        files = await window.api.listDirectory(path)
      }


      setItems(files)
    } catch (error) {
      console.error('Error loading directory:', error)
      setItems([])
    }
  }

  const handleItemClick = (item: ProjectType): void => {
    if (item.type === 'folder') {
      setCurrentPath(item.path)
      setPathHistory([...pathHistory, { name: item.name, path: item.path }])
    } else if (item.name.endsWith('.mp4')) {
      setPreviewFile(item)
    } else if (item.name.endsWith('.mp3') || item.name.endsWith('.wav')) {
      setAudioFile(item)
    } else if (item.name.endsWith('.json')) {
      setJsonFile(item)
    } else if (item.name.endsWith('.ass')) {
      setAssFile(item)
    }
  }

  const handleBreadcrumbClick = (index: number): void => {
    const newHistory = pathHistory.slice(0, index + 1)
    const targetPath = newHistory[newHistory.length - 1].path
    setPathHistory(newHistory)
    setCurrentPath(targetPath)
  }

  const formatSize = (bytes: number): string => {
    if (bytes === 0) return '0 B'
    const k = 1024
    const sizes = ['B', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
  }

  const formatDate = (date: Date): string => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(date))
  }

  const getFileIcon = (item: ProjectType): React.ReactNode => {
    if (item.type === 'folder') {
      return <Folder className="h-[20px] w-[20px] text-blue-500" />
    }
    if (item.name.endsWith('.mp4')) {
      return <FileVideo className="h-[20px] w-[20px] text-purple-500" />
    }
    if (item.name.endsWith('.mp3') || item.name.endsWith('.wav')) {
      return <FileAudio className="h-[20px] w-[20px] text-green-500" />
    }
    // json or ass file
    if (item.name.endsWith('.json')) {
      return <FileText className="h-[20px] w-[20px] text-gray-500" />
    }
    if (item.name.endsWith('.ass')) {
      return <FileText className="h-[20px] w-[20px] text-gray-500" />
    }


    return <File className="h-[20px] w-[20px] text-gray-500" />
  }

  return (
    <div className="flex flex-col gap-[16px]">
      {/* Header */}
      <div className="flex flex-col gap-[8px]">
        <h1 className="text-[32px] font-bold">Library</h1>
        <p className="text-[14px] text-muted-foreground">Browse and manage your Generated Clips</p>
      </div>

      {/* Breadcrumb */}
      <div className="flex items-center gap-[8px] text-[14px] py-[8px] px-[12px] bg-muted/50 dark:bg-muted/20 rounded-lg">
        {pathHistory.map((item, index) => (
          <div key={index} className="flex items-center gap-[8px]">
            {index > 0 && <ChevronRight className="h-[16px] w-[16px] text-muted-foreground" />}
            <button
              onClick={() => handleBreadcrumbClick(index)}
              className="flex items-center gap-[6px] hover:text-primary transition-colors"
            >
              {index === 0 && <Home className="h-[16px] w-[16px]" />}
              <span>{item.name}</span>
            </button>
          </div>
        ))}
      </div>

      {/* File List */}
      {items.length === 0 ? (
        <div className="rounded-lg border border-border bg-card p-[48px] text-center">
          <div className="flex flex-col items-center gap-[16px]">
            <div className="h-[64px] w-[64px] rounded-full bg-muted flex items-center justify-center">
              <Folder className="h-[32px] w-[32px] text-muted-foreground" />
            </div>
            <div>
              <h3 className="text-[18px] font-semibold mb-[8px]">Empty Directory</h3>
              <p className="text-muted-foreground">This directory has no files or folders</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-[8px]">
          {items.map((item, index) => (
            <Card
              key={index}
              className="hover:bg-muted/50 dark:hover:bg-muted/20 transition-colors cursor-pointer"
              onClick={() => handleItemClick(item)}
            >
              <CardContent className="p-[16px] flex items-center gap-[16px]">
                {getFileIcon(item)}
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-[14px] truncate">{item.name}</div>
                  <div className="text-[12px] text-muted-foreground">
                    {formatDate(item.updatedAt)} • {item.type === 'folder' ? 'Folder' : formatSize(item.size)}
                  </div>
                </div>
                {item.type === 'folder' && (
                  <ChevronRight className="h-[20px] w-[20px] text-muted-foreground" />
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Video Preview Modal */}
      <Dialog open={!!previewFile} onOpenChange={(open) => !open && setPreviewFile(null)}>
        <DialogContent onClose={() => setPreviewFile(null)} className="max-w-[90vw] w-[1200px]">
          <DialogHeader>
            <DialogTitle>{previewFile?.name}</DialogTitle>
          </DialogHeader>
          <DialogBody>
            {previewFile && (
              <video
                src={`file://${previewFile.path}`}
                controls
                className="w-full rounded-lg"
                autoPlay
              />
            )}
          </DialogBody>
          <DialogFooter>
            <Button variant="outline" onClick={() => setPreviewFile(null)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>


      {/* JSON Viewer Modal */}
      <Dialog open={!!jsonFile} onOpenChange={(open) => {
        if (!open) {
          setJsonFile(null)
          setJsonContent('')
        }
      }}>
        <DialogContent onClose={() => {
          setJsonFile(null)
          setJsonContent('')
        }} className="max-w-[90vw] w-[1200px]">
          <DialogHeader>
            <DialogTitle>{jsonFile?.name}</DialogTitle>
          </DialogHeader>
          <DialogBody>
            {jsonFile && (
              <div className="w-full">
                <pre className="bg-gray-900 text-white rounded-lg p-[16px] overflow-auto max-h-[60vh] text-[13px]">
                  {jsonContent}
                </pre>
                <div className="text-[12px] text-muted-foreground mt-[12px]">
                  {formatSize(jsonFile.size)} • {formatDate(jsonFile.updatedAt)}
                </div>
              </div>
            )}
          </DialogBody>
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setJsonFile(null)
              setJsonContent('')
            }}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>




      {/* ASS Viewer Modal */}
      <Dialog open={!!assFile} onOpenChange={(open) => !open && setAssFile(null)}>
        <DialogContent onClose={() => setAssFile(null)} className="max-w-[90vw] w-[1200px]">
          <DialogHeader>
            <DialogTitle>{assFile?.name}</DialogTitle>
          </DialogHeader>
          <DialogBody>
            {assFile && (
              <div className="w-full">
                <pre className="bg-gray-900 text-white rounded-lg p-[16px] overflow-auto max-h-[60vh] text-[13px]">
                  {assContent}
                </pre>
                <div className="text-[12px] text-muted-foreground mt-[12px]">
                  {formatSize(assFile.size)} • {formatDate(assFile.updatedAt)}
                </div>
              </div>
            )}
          </DialogBody>
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setAssFile(null)
              setAssContent('')
            }}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>


      {/* Audio Player Modal */}
      <Dialog open={!!audioFile} onOpenChange={(open) => !open && setAudioFile(null)}>
        <DialogContent onClose={() => setAudioFile(null)} className="max-w-[500px]">
          <DialogHeader>
            <DialogTitle>{audioFile?.name}</DialogTitle>
          </DialogHeader>
          <DialogBody>
            {audioFile && (
              <div className="flex flex-col items-center gap-[24px] py-[24px]">
                <div className="h-[120px] w-[120px] rounded-full bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center">
                  <FileAudio className="h-[60px] w-[60px] text-white" />
                </div>
                <audio
                  src={`file://${audioFile.path}`}
                  controls
                  className="w-full"
                  autoPlay
                />
                <div className="text-[12px] text-muted-foreground">
                  {formatSize(audioFile.size)} • {formatDate(audioFile.updatedAt)}
                </div>
              </div>
            )}
          </DialogBody>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAudioFile(null)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default ProjectsPage
