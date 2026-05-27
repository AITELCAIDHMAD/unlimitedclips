import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useAppStore } from '@renderer/context/zustend'
import { Link as LinkIcon, Play, Upload } from 'lucide-react'
import { useEffect, useState } from 'react'

type InputMode = 'upload' | 'url'

export function UploadVideo(): React.JSX.Element {
  const [mode, setMode] = useState<InputMode>('upload')
  const [url, setUrl] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [videoUrl, setVideoUrl] = useState<string>('')

  const workStarted = useAppStore((state) => state.workStarted)
  const setWorkStarted = useAppStore((state) => state.setWorkStarted)

  const setCurrentVideoPath = useAppStore((state) => state.setCurrentVideoPath)
  const currentVideoPath = useAppStore((state) => state.currentVideoPath)

  // Helper function to convert file path to proper URL for video element
  const getVideoUrl = (path: string | null): string => {
    if (!path) return ''

    if (
      path.startsWith('http://') ||
      path.startsWith('https://') ||
      path.startsWith('file://')
    ) {
      return path
    }

    return "file://" + path
  }

  // Update video URL whenever currentVideoPath changes
  useEffect(() => {
    if (currentVideoPath) {
      const url = getVideoUrl(currentVideoPath)
      console.log('Original path:', currentVideoPath)
      console.log('Converted URL:', url)
      setVideoUrl(url)
    } else {
      setVideoUrl('')
    }
  }, [currentVideoPath])




  const handleFileUpload = async (): Promise<void> => {
    try {
      setIsLoading(true)
      // Use Electron's dialog API to open file picker
      const result = await window.electron.ipcRenderer.invoke('dialog:openFile', {
        properties: ['openFile'],
        filters: [
          {
            name: 'Videos',
            extensions: ['mp4', 'mov', 'avi', 'mkv', 'webm', 'flv', 'wmv', 'm4v']
          }
        ]
      })

      if (!result.canceled && result.filePaths.length > 0) {
        const filePath = result.filePaths[0]
        setCurrentVideoPath(filePath || null)
      }
    } catch (error) {
      console.error('Error selecting file:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleUrlSubmit = (): void => {
    if (url.trim()) {
      const trimmedUrl = url.trim()
      setCurrentVideoPath(trimmedUrl)
    }
  }

  return (
    <div className="space-y-[16px]">
      {/* Mode Selector */}
      <div className="flex gap-[8px] p-[4px] bg-muted rounded-lg">
        <button
          onClick={() => setMode('upload')}
          className={cn(
            'flex-1 flex items-center justify-center gap-[8px] px-[16px] py-[8px] rounded-md text-[14px] font-medium transition-colors',
            mode === 'upload'
              ? 'bg-background text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <Upload className="h-[16px] w-[16px]" />
          Upload File
        </button>
        <button
          onClick={() => setMode('url')}
          className={cn(
            'flex-1 flex items-center justify-center gap-[8px] px-[16px] py-[8px] rounded-md text-[14px] font-medium transition-colors',
            mode === 'url'
              ? 'bg-background text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <LinkIcon className="h-[16px] w-[16px]" />
          From URL
        </button>
      </div>

      {/* Upload Mode */}
      {mode === 'upload' && (
        <div className="space-y-[12px]">
          <div className="border-2 border-dashed border-border rounded-lg p-[32px] text-center">
            <div className="flex flex-col items-center gap-[12px]">
              <div className="rounded-full bg-primary/10 p-[12px]">
                <Upload className="h-[24px] w-[24px] text-primary" />
              </div>
              <div className="space-y-[4px]">
                <p className="text-[14px] font-medium">
                  {currentVideoPath ? 'File Selected' : 'Choose a video file'}
                </p>

                {!currentVideoPath && (
                  <p className="text-[12px] text-muted-foreground">
                    Supports MP4, MOV, AVI, MKV, and more
                  </p>
                )}
              </div>
              <Button onClick={handleFileUpload} disabled={isLoading}>
                {isLoading ? 'Opening...' : currentVideoPath ? 'Choose Different File' : 'Browse Files'}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* URL Mode */}
      {mode === 'url' && (
        <div className="space-y-[12px]">
          <div className="space-y-[8px]">
            <label htmlFor="video-url" className="text-[14px] font-medium">
              Video URL
            </label>
            <input
              id="video-url"
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleUrlSubmit()
                }
              }}
              placeholder="https://example.com/video.mp4"
              className="flex h-[40px] w-full rounded-md border border-input bg-background px-[12px] py-[8px] text-[14px] ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            />
            <p className="text-[12px] text-muted-foreground">
              Enter a direct link to a video file or streaming URL
            </p>
          </div>
          <Button onClick={handleUrlSubmit} disabled={!url.trim()} className="w-full">
            Use This URL
          </Button>
        </div>
      )}

      {/* Video Preview */}
      {currentVideoPath && (
        <div className="space-y-[12px] max-w-[800px] mx-auto">
          <div className="space-y-[8px]">
            <label className="text-[14px] font-medium">Video Preview</label>
            <p className="text-[12px] text-muted-foreground break-all">
              Path: {currentVideoPath}
            </p>
            <div className="relative rounded-lg overflow-hidden bg-black border border-border">
              <video
                key={currentVideoPath}
                src={(getVideoUrl(currentVideoPath || ''))}
                controls
                width="100%"
                height="500px"
                autoPlay
                muted
                onError={(e) => {
                  console.error('Video error:', e)
                }}
              />
            </div>
          </div>

          {/* Start Process Button */}
          <Button
            loading={workStarted}
            onClick={() => setWorkStarted(true)}
            className="w-full bg-[#FF8C00] hover:bg-[#FF8C00]/90 text-primary-foreground font-medium"
            size="lg"
          >
            <Play className="h-[18px] w-[18px] mr-[8px] text-white" />
            Start Process
          </Button>
        </div>
      )}
    </div>
  )
}
