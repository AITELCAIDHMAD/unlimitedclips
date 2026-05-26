import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { useAppStore } from '@renderer/context/zustend'
import { Moon, Palette, Settings2, Sun } from 'lucide-react'
import { useState } from 'react'

interface SettingsPageProps { }

function SettingsPage(_props: SettingsPageProps): React.JSX.Element {
  const { theme, setTheme, sidebarCollapsed, setSidebarCollapsed } = useAppStore()
  const [autoSave, setAutoSave] = useState(true)
  const [notifications, setNotifications] = useState(true)


  const version = window.electron.process.versions.electron

  return (
    <div className="flex flex-col gap-[24px]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-[12px]">
          <Settings2 className="h-[32px] w-[32px] text-primary" />
          <h1 className="text-[32px] font-bold">Settings</h1>
        </div>
      </div>

      {/* Appearance Settings */}
      <div className="rounded-lg border border-border bg-card">
        <div className="flex items-center gap-[12px] p-[20px] pb-[16px]">
          <Palette className="h-[20px] w-[20px] text-primary" />
          <h2 className="text-[20px] font-semibold">Appearance</h2>
        </div>
        <Separator />
        <div className="space-y-[20px] p-[20px]">
          {/* Theme Selector */}
          <div className="flex items-center justify-between">
            <div className="space-y-[4px]">
              <Label htmlFor="theme" className="text-[14px] font-medium">
                Theme
              </Label>
              <p className="text-[12px] text-muted-foreground">
                Choose your preferred color scheme
              </p>
            </div>
            <Select value={theme} onValueChange={(value: 'light' | 'dark') => setTheme(value)}>
              <SelectTrigger id="theme" className="w-[180px]">
                <div className="flex items-center gap-[8px]">

                  <SelectValue />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light">
                  <div className="flex items-center gap-[8px]">
                    <Sun className="h-[16px] w-[16px]" />
                    <span>Light</span>
                  </div>
                </SelectItem>
                <SelectItem value="dark">
                  <div className="flex items-center gap-[8px]">
                    <Moon className="h-[16px] w-[16px]" />
                    <span>Dark</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Separator />

          {/* Sidebar Collapsed */}
          <div className="flex items-center justify-between">
            <div className="space-y-[4px]">
              <Label htmlFor="sidebar" className="text-[14px] font-medium">
                Collapsed Sidebar
              </Label>
              <p className="text-[12px] text-muted-foreground">
                Start with sidebar in collapsed state
              </p>
            </div>
            <Switch
              id="sidebar"
              checked={sidebarCollapsed}
              onCheckedChange={setSidebarCollapsed}
            />
          </div>
        </div>
      </div>

      {/* General Settings */}
      <div className="rounded-lg border border-border bg-card">
        <div className="flex items-center gap-[12px] p-[20px] pb-[16px]">
          <Settings2 className="h-[20px] w-[20px] text-primary" />
          <h2 className="text-[20px] font-semibold">General</h2>
        </div>
        <Separator />
        <div className="space-y-[20px] p-[20px]">
          {/* Auto Save */}
          <div className="flex items-center justify-between">
            <div className="space-y-[4px]">
              <Label htmlFor="autosave" className="text-[14px] font-medium">
                Auto Save
              </Label>
              <p className="text-[12px] text-muted-foreground">
                Automatically save changes while editing
              </p>
            </div>
            <Switch
              id="autosave"
              checked={autoSave}
              onCheckedChange={setAutoSave}
            />
          </div>

          <Separator />

          {/* Notifications */}
          <div className="flex items-center justify-between">
            <div className="space-y-[4px]">
              <Label htmlFor="notifications" className="text-[14px] font-medium">
                Notifications
              </Label>
              <p className="text-[12px] text-muted-foreground">
                Show desktop notifications for important events
              </p>
            </div>
            <Switch
              id="notifications"
              checked={notifications}
              onCheckedChange={setNotifications}
            />
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="rounded-lg border border-border bg-card">
        <div className="p-[20px]">
          <h2 className="mb-[12px] text-[20px] font-semibold">About</h2>
          <div className="space-y-[8px] text-[14px] text-muted-foreground">
            <p>
              <span className="font-medium text-foreground">Version:</span> {version}
            </p>

            <p className="text-[12px]">© 2026 UnlimitedClips. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SettingsPage
