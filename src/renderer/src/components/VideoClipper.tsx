import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Upload, Link, Scissors, FolderOpen, CheckCircle, XCircle } from 'lucide-react'

interface ClipInfo {
  clipNumber: number
  startTime: number
  duration: number
  outputPath: string
}

interface ProcessingProgress {
  stage: 'downloading' | 'analyzing' | 'clipping' | 'complete' | 'error'
  message: string
  progress?: number
  clips?: ClipInfo[]
  error?: string
}

export const VideoClipper: React.FC = () => {
  const [inputMethod, setInputMethod] = useState<'file' | 'url'>('file')
  const [videoUrl, setVideoUrl] = useState<string>('')
  const [selectedFile, setSelectedFile] = useState<string | null>(null)
  const [numClips, setNumClips] = useState<number>(5)
  const [clipDuration, setClipDuration] = useState<number>(10)
  const [processing, setProcessing] = useState<boolean>(false)
  const [progress, setProgress] = useState<ProcessingProgress | null>(null)
  const [clips, setClips] = useState<ClipInfo[]>([])

  useEffect(() => {
    const unsubscribe = window.api.onProgressUpdate((progressData) => {
      setProgress(progressData)
      if (progressData.stage === 'complete' && progressData.clips) {
        setClips(progressData.clips)
        setProcessing(false)
      } else if (progressData.stage === 'error') {
        setProcessing(false)
      }
    })

    return () => {
      unsubscribe()
    }
  }, [])

  const handleSelectFile = async (): Promise<void> => {
    const filePath = await window.api.selectVideoFile()
    if (filePath) {
      setSelectedFile(filePath)
    }
  }

  const handleProcess = async (): Promise<void> => {
    const inputSource = inputMethod === 'url' ? videoUrl : selectedFile

    if (!inputSource) {
      alert('Please select a video file or enter a URL')
      return
    }

    if (numClips < 1 || numClips > 20) {
      alert('Number of clips must be between 1 and 20')
      return
    }

    if (clipDuration < 1 || clipDuration > 60) {
      alert('Clip duration must be between 1 and 60 seconds')
      return
    }

    setProcessing(true)
    setProgress(null)
    setClips([])

    const result = await window.api.processVideo(
      inputSource,
      inputMethod === 'url',
      numClips,
      clipDuration
    )

    if (!result.success) {
      alert(`Error: ${result.error}`)
      setProcessing(false)
    }
  }

  const handleOpenFolder = async (clipPath: string): Promise<void> => {
    await window.api.openClipsFolder(clipPath)
  }

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-16px py-24px">
      <div className="mb-24px text-center">
        <h1 className="text-32px font-bold mb-8px dark:text-white">Video Clipper</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Create random clips from your videos using FFmpeg
        </p>
      </div>

      <Card className="p-24px mb-24px">
        <div className="mb-24px">
          <h2 className="text-20px font-semibold mb-16px dark:text-white">Input Method</h2>
          <div className="flex gap-12px">
            <Button
              variant={inputMethod === 'file' ? 'default' : 'outline'}
              onClick={() => setInputMethod('file')}
              className="flex-1"
              data-tooltip-id="global"
              data-tooltip-content="Select a video file from your computer"
            >
              <Upload className="mr-8px h-16px w-16px" />
              Local File
            </Button>
            <Button
              variant={inputMethod === 'url' ? 'default' : 'outline'}
              onClick={() => setInputMethod('url')}
              className="flex-1"
              data-tooltip-id="global"
              data-tooltip-content="Enter a video URL to download"
            >
              <Link className="mr-8px h-16px w-16px" />
              URL
            </Button>
          </div>
        </div>

        {inputMethod === 'file' ? (
          <div className="mb-24px">
            <label className="block text-14px font-medium mb-8px dark:text-white">
              Select Video File
            </label>
            <div className="flex gap-12px">
              <Button
                onClick={handleSelectFile}
                variant="outline"
                className="flex-shrink-0"
                data-tooltip-id="global"
                data-tooltip-content="Browse for video file"
              >
                <Upload className="mr-8px h-16px w-16px" />
                Browse
              </Button>
              <div className="flex-1 px-12px py-8px bg-gray-100 dark:bg-gray-800 rounded-md text-14px overflow-hidden text-ellipsis whitespace-nowrap dark:text-white">
                {selectedFile || 'No file selected'}
              </div>
            </div>
          </div>
        ) : (
          <div className="mb-24px">
            <label className="block text-14px font-medium mb-8px dark:text-white">
              Video URL
            </label>
            <input
              type="text"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="https://example.com/video.mp4"
              className="w-full px-12px py-8px border rounded-md dark:bg-gray-800 dark:border-gray-700 dark:text-white"
            />
          </div>
        )}

        <div className="grid grid-cols-2 gap-16px mb-24px">
          <div>
            <label className="block text-14px font-medium mb-8px dark:text-white">
              Number of Clips
            </label>
            <input
              type="number"
              value={numClips}
              onChange={(e) => setNumClips(parseInt(e.target.value) || 5)}
              min="1"
              max="20"
              className="w-full px-12px py-8px border rounded-md dark:bg-gray-800 dark:border-gray-700 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-14px font-medium mb-8px dark:text-white">
              Clip Duration (seconds)
            </label>
            <input
              type="number"
              value={clipDuration}
              onChange={(e) => setClipDuration(parseInt(e.target.value) || 10)}
              min="1"
              max="60"
              className="w-full px-12px py-8px border rounded-md dark:bg-gray-800 dark:border-gray-700 dark:text-white"
            />
          </div>
        </div>

        <Button
          onClick={handleProcess}
          disabled={processing || (!selectedFile && !videoUrl)}
          className="w-full"
          size="lg"
          data-tooltip-id="global"
          data-tooltip-content="Start processing video"
        >
          <Scissors className="mr-8px h-16px w-16px" />
          {processing ? 'Processing...' : 'Create Clips'}
        </Button>
      </Card>

      {progress && (
        <Card className="p-24px mb-24px">
          <div className="mb-16px">
            <div className="flex items-center gap-12px mb-8px">
              {progress.stage === 'complete' ? (
                <CheckCircle className="h-20px w-20px text-green-500" />
              ) : progress.stage === 'error' ? (
                <XCircle className="h-20px w-20px text-red-500" />
              ) : (
                <div className="h-20px w-20px border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
              )}
              <h3 className="text-18px font-semibold dark:text-white">{progress.message}</h3>
            </div>
            {progress.error && (
              <p className="text-red-500 text-14px">{progress.error}</p>
            )}
          </div>
          {progress.progress !== undefined && (
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-8px overflow-hidden">
              <div
                className="bg-blue-500 h-full transition-all duration-300"
                style={{ width: `${progress.progress}%` }}
              />
            </div>
          )}
        </Card>
      )}

      {clips.length > 0 && (
        <Card className="p-24px">
          <h2 className="text-20px font-semibold mb-16px dark:text-white">Generated Clips</h2>
          <div className="space-y-12px">
            {clips.map((clip) => (
              <div
                key={clip.clipNumber}
                className="flex items-center justify-between px-16px py-12px bg-gray-50 dark:bg-gray-800 rounded-md"
              >
                <div>
                  <p className="font-medium dark:text-white">Clip {clip.clipNumber}</p>
                  <p className="text-14px text-gray-600 dark:text-gray-400">
                    Start: {formatTime(clip.startTime)} • Duration: {clip.duration}s
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleOpenFolder(clip.outputPath)}
                  data-tooltip-id="global"
                  data-tooltip-content="Open clip location"
                >
                  <FolderOpen className="h-16px w-16px" />
                </Button>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
