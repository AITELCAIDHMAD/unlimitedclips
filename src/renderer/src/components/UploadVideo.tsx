import { useState } from 'react'
import { Upload, Link as LinkIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface UploadVideoProps {
  onVideoSelect: (path: string) => void
  className?: string
}

type InputMode = 'upload' | 'url'

export function UploadVideo({ onVideoSelect, className }: UploadVideoProps): React.JSX.Element {
  const [mode, setMode] = useState<InputMode>('upload')
  const [url, setUrl] = useState('')
  const [selectedFile, setSelectedFile] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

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
        setSelectedFile(filePath)
        onVideoSelect(filePath)
      }
    } catch (error) {
      console.error('Error selecting file:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleUrlSubmit = (): void => {
    if (url.trim()) {
      onVideoSelect(url.trim())
    }
  }

  return (
    <div className={cn('space-y-[16px]', className)}>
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
                  {selectedFile ? 'File Selected' : 'Choose a video file'}
                </p>
                {selectedFile && (
                  <p className="text-[12px] text-muted-foreground break-all">{selectedFile}</p>
                )}
                {!selectedFile && (
                  <p className="text-[12px] text-muted-foreground">
                    Supports MP4, MOV, AVI, MKV, and more
                  </p>
                )}
              </div>
              <Button onClick={handleFileUpload} disabled={isLoading}>
                {isLoading ? 'Opening...' : selectedFile ? 'Choose Different File' : 'Browse Files'}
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
    </div>
  )
}
