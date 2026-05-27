import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useAppStore } from '@renderer/context/zustend'
import { Link as LinkIcon, Play, Upload, X } from 'lucide-react'
import { useEffect, useState } from 'react'


import ReactPlayer from 'react-player'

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

        // scroll to video preview
        const videoPreview = document.getElementById('video-preview')
        if (videoPreview) {
          videoPreview.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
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
    <div className="space-y-[12px]">
      {/* Mode Selector */}
      <div className="flex gap-[4px] p-[2px] bg-muted rounded-md">
        <button
          onClick={() => setMode('upload')}
          className={cn(
            'flex-1 flex items-center justify-center gap-[6px] px-[12px] py-[6px] rounded-sm text-[13px] font-medium transition-colors',
            mode === 'upload'
              ? 'bg-background text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <Upload className="h-[14px] w-[14px]" />
          Upload Video
        </button>
        <button
          onClick={() => setMode('url')}
          className={cn(
            'flex-1 flex items-center justify-center gap-[6px] px-[12px] py-[6px] rounded-sm text-[13px] font-medium transition-colors',
            mode === 'url'
              ? 'bg-background text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <LinkIcon className="h-[14px] w-[14px]" />
          Video URL
        </button>
      </div>

      {/* Upload Mode */}
      {mode === 'upload' && (
        <div className="border border-dashed border-border rounded-md p-[16px] text-center">
          <div className="flex flex-col items-center gap-[8px]">
            <Upload className="h-[18px] w-[18px] text-muted-foreground" />

            <Button onClick={handleFileUpload} disabled={isLoading || workStarted} size="sm">
              {isLoading ? 'Opening...' : currentVideoPath ? 'Change video' : 'Upload a video'}
            </Button>
          </div>
        </div>
      )}

      {/* URL Mode */}
      {mode === 'url' && (
        <div className="space-y-[8px]">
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
            className="flex h-[36px] w-full rounded-md border border-input bg-background px-[10px] py-[6px] text-[13px] ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          />
          <Button onClick={handleUrlSubmit} disabled={!url.trim()} className="w-full" size="sm">
            Load URL
          </Button>
        </div>
      )}

      {/* Video Preview */}

      <div className="space-y-[12px] max-w-[800px] mx-auto">
        <div className="space-y-[8px]">
          {!workStarted && <label className="text-[14px] font-medium">Video Preview</label>}

          <div className="relative rounded-lg overflow-hidden bg-black border border-border">
            <ReactPlayer
              id="video-preview"
              key={currentVideoPath}
              src={(getVideoUrl(currentVideoPath || 'https://www.youtube.com/watch?v=QsADe9WuR40&list=RDMg-x1Mhjwgk&index=5'))}
              controls
              width="100%"
              height="500px"
              autoPlay={true}
              muted={workStarted ? true : false}
              loop={true}
              onError={(e) => {
                console.error('Video error:', e)
              }}
            />

            {/* Progress overlay when work is started */}
            {workStarted && (
              <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex flex-col justify-center items-center p-[24px] space-y-[16px]">
                <div className="w-full max-w-[600px] space-y-[12px]">
                  {/* Progress bar for processing */}
                  <div className="w-full h-3 bg-muted rounded-lg overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-orange-400 to-orange-600 animate-pulse" style={{ width: '60%' }} />
                  </div>

                  {/* Processing note */}
                  <div className="text-center text-sm text-white font-medium">
                    Processing video... This may take a few minutes. You can do other things while processing. you will get notified when it's ready.
                  </div>

                  {/* Cancel button */}
                  <div className="flex justify-center pt-[8px]">
                    <Button
                      onClick={() => setWorkStarted(false)}
                      size="sm"
                      className="bg-red-500 hover:bg-red-600 text-white font-bold"
                    >
                      <X className="h-[18px] w-[18px] mr-[8px]" />
                      Cancel Processing
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Start Process Button */}
        {currentVideoPath && <Button
          loading={workStarted}
          onClick={() => setWorkStarted(true)}
          className="w-full bg-[#FF8C00] hover:bg-[#FF8C00]/90 text-primary-foreground  dark:text-white font-bold pulse-button animate-pulse hover:animate-none"
          size="lg"
        >
          {!workStarted && <Play className="h-[18px] w-[18px] mr-[8px] text-white dark:text-white" />}
          Generate Clips
        </Button>
        }
      </div>

    </div>
  )
}
