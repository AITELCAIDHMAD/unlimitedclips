import { cn } from '@/lib/utils'
import { X } from 'lucide-react'
import * as React from 'react'

interface DialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: React.ReactNode
}

export function Dialog({ open, onOpenChange, children }: DialogProps): React.JSX.Element | null {
  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') {
        onOpenChange(false)
      }
    }

    if (open) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [open, onOpenChange])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => onOpenChange(false)}
      />
      {/* Content */}
      <div className="relative z-50">{children}</div>
    </div>
  )
}

interface DialogContentProps {
  className?: string
  children: React.ReactNode
  onClose?: () => void
}

export function DialogContent({
  className,
  children,
  onClose
}: DialogContentProps): React.JSX.Element {
  return (
    <div
      className={cn(
        'relative bg-background rounded-lg shadow-lg border border-border max-h-[90vh] overflow-y-auto',
        className
      )}
    >
      {onClose && (
        <button
          onClick={onClose}
          className="absolute right-[12px] top-[12px] rounded-full p-[4px] hover:bg-muted transition-colors z-10"
        >
          <X className="h-[20px] w-[20px]" />
        </button>
      )}
      {children}
    </div>
  )
}

interface DialogHeaderProps {
  className?: string
  children: React.ReactNode
}

export function DialogHeader({ className, children }: DialogHeaderProps): React.JSX.Element {
  return <div className={cn('px-[24px] py-[16px] border-b border-border', className)}>{children}</div>
}

interface DialogTitleProps {
  className?: string
  children: React.ReactNode
}

export function DialogTitle({ className, children }: DialogTitleProps): React.JSX.Element {
  return <h2 className={cn('text-[18px] font-semibold', className)}>{children}</h2>
}

interface DialogBodyProps {
  className?: string
  children: React.ReactNode
}

export function DialogBody({ className, children }: DialogBodyProps): React.JSX.Element {
  return <div className={cn('p-[24px]', className)}>{children}</div>
}

interface DialogFooterProps {
  className?: string
  children: React.ReactNode
}

export function DialogFooter({ className, children }: DialogFooterProps): React.JSX.Element {
  return (
    <div className={cn('px-[24px] py-[16px] border-t border-border flex justify-end gap-[8px]', className)}>
      {children}
    </div>
  )
}
