import { Button } from '@/components/ui/button'
import { useAppStore } from '@renderer/context/zustend'
import { getVideoUrl } from '@renderer/utils'
import { AlertCircle, Link as LinkIcon, Play, Upload, X } from 'lucide-react'
import { useEffect, useState } from 'react'


import ReactPlayer from 'react-player'

export function UploadVideo({
  onWorkFinished
}: {
  onWorkFinished: (clipsFolder: string) => void
}): React.JSX.Element {
  const [url, setUrl] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [urlError, setUrlError] = useState<string>('')

  const workStarted = useAppStore((state) => state.workStarted)
  const setWorkStarted = useAppStore((state) => state.setWorkStarted)

  const setCurrentVideoPath = useAppStore((state) => state.setCurrentVideoPath)
  const currentVideoPath = useAppStore((state) => state.currentVideoPath)




  const handleStartProcess = (): void => {
    setWorkStarted(true);
    // scroll to clips-preview
    document?.getElementById('clips-preview')?.scrollIntoView({ behavior: 'smooth', block: 'center' })


    window.api.startWork(currentVideoPath || '', currentVideoPath?.startsWith('http') ? 'url' : 'file')
      .then((clipsFolder) => {
        setWorkStarted(false);
        onWorkFinished(clipsFolder)
      })
      .catch((error) => {
        console.error('Error starting work:', error)
      })

  }

  // URL validation function
  const isValidUrl = (urlString: string): boolean => {
    try {
      const trimmed = urlString.trim()
      if (!trimmed) return false

      // Check if it's a valid URL
      const url = new URL(trimmed)

      // Check if it has http or https protocol
      if (!url.protocol.startsWith('http')) return false

      return true
    } catch {
      return false
    }
  }

  // Auto-validate and preview URL when pasted or changed
  useEffect(() => {
    const trimmedUrl = url.trim()

    // Clear error if input is empty
    if (!trimmedUrl) {
      setUrlError('')
      return
    }

    // Validate URL format
    if (isValidUrl(trimmedUrl)) {
      setUrlError('')
      setCurrentVideoPath(trimmedUrl)

      // Scroll to video preview


      document?.getElementById('video-preview')?.scrollIntoView({ behavior: 'smooth', block: 'center' })


    } else {
      // Set error for invalid URL
      setUrlError('Please enter a valid URL starting with http:// or https://')
    }
  }, [url, setCurrentVideoPath])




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

        document?.getElementById('video-preview')?.scrollIntoView({ behavior: 'smooth', block: 'center' })

      }
    } catch (error) {
      console.error('Error selecting file:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-[12px]">
      {/* Unified Upload and URL Input */}
      <div className="space-y-[12px] shadow-lg rounded-lg p-[16px] border border-border">
        {/* Upload Section */}
        <div className="border border-dashed border-border rounded-md p-[16px] text-center">
          <div className="flex flex-col items-center gap-[8px]">
            <Upload className="h-[18px] w-[18px] text-muted-foreground" />
            <Button onClick={handleFileUpload} disabled={isLoading || workStarted} size="sm">
              {isLoading ? 'Opening...' : currentVideoPath ? 'Change video' : 'Upload video'}
            </Button>
          </div>
        </div>

        {/* Divider */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-[12px] uppercase">
            <span className="bg-background px-[8px] text-muted-foreground">or</span>
          </div>
        </div>

        {/* URL Section */}
        <div className="space-y-[8px]">
          <div className="flex items-center gap-[8px]">
            <LinkIcon className="h-[14px] w-[14px] text-muted-foreground" />
            <span className="text-[13px] font-medium text-foreground">Paste Video URL</span>
          </div>
          <input
            id="video-url"
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com/video.mp4"
            disabled={workStarted}
            className={`flex h-[36px] w-full rounded-md border ${urlError ? 'border-red-500 dark:border-red-500' : 'border-input'} bg-background px-[10px] py-[6px] text-[13px] ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 ${urlError ? 'focus-visible:ring-red-500' : 'focus-visible:ring-ring'} focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50`}
          />
          {urlError && (
            <div className="flex items-center gap-[6px] text-red-500 dark:text-red-400 text-[12px]">
              <AlertCircle className="h-[14px] w-[14px]" />
              <span>{urlError}</span>
            </div>
          )}
        </div>
      </div>

      {/* Video Preview */}

      <div className="space-y-[12px] max-w-[800px] mx-auto">
        <div className="space-y-[8px]">
          {!workStarted && <label className="text-[14px] font-medium">Preview</label>}

          <div id="video-preview" className="relative rounded-lg overflow-hidden bg-black border border-border">
            <ReactPlayer

              key={currentVideoPath}
              src={(getVideoUrl(currentVideoPath || 'https://www.youtube.com/watch?v=d9mWh03Z0SA'))}
              controls
              width="100%"
              height="500px"
              autoPlay={true}
              muted={true}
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
          id="cta-button"
          loading={workStarted}
          onClick={() => handleStartProcess()}
          className="w-full bg-[#FF8C00] hover:bg-[#FF8C00]/90 text-primary-foreground  dark:text-white font-bold "
          size="lg"
        >
          {!workStarted && <Play className="h-[18px] w-[18px] mr-[8px] text-white dark:text-white" />}
          Click to Start Generating Clips
        </Button>
        }
      </div>

    </div>
  )
}
