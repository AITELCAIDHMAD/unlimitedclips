import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger
} from '@/components/ui/sidebar'

import { useAppStore } from '@renderer/context/zustend'
import { PricingModal } from '@renderer/modals/pricingModal'
import { FileText, HelpCircle, Key, MessageCircle, Settings, Video } from 'lucide-react'
import { lazy, Suspense, useEffect } from 'react'
import { NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { Tooltip } from 'react-tooltip'
import { Toaster } from "sonner"

import logoDark from '@renderer/assets/logo-dark.png'
import logoLight from '@renderer/assets/logo-light.png'


// Lazy load pages
const HomePage = lazy(() => import('./pages/HomePage'))
const VideosPage = lazy(() => import('./pages/VideosPage'))
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'))
const LicensePage = lazy(() => import('./pages/LicensePage'))
const SettingsPage = lazy(() => import('./pages/SettingsPage'))
const SupportPage = lazy(() => import('./pages/SupportPage'))
const ChatPage = lazy(() => import('./pages/ChatPage'))

// Loading component
function PageLoader(): React.JSX.Element {
  return (
    <div className="flex h-[400px] items-center justify-center">
      <div className="flex flex-col items-center gap-[8px]">
        <div className="h-[32px] w-[32px] animate-spin rounded-full border-[4px] border-primary border-t-transparent"></div>
        <p className="text-[14px] text-muted-foreground">Loading...</p>
      </div>
    </div>
  )
}

function App(): React.JSX.Element {
  const location = useLocation()
  const theme = useAppStore((state) => state.theme)

  useEffect(() => {
    window.api.notify().then(() => {
      console.log('Notification sent')
    })
  }, [])

  // Apply theme to document
  useEffect(() => {
    const root = document.documentElement
    root.classList.remove('light', 'dark')

    root.classList.add(theme)
  }, [theme])

  // Listen for system theme changes when theme is set to 'system'
  useEffect(() => {



    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = (e: MediaQueryListEvent) => {
      const root = document.documentElement
      root.classList.remove('light', 'dark')
      root.classList.add(e.matches ? 'dark' : 'light')
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [theme])


  const navigate = useNavigate()

  return (
    <>
      <SidebarProvider>
        <Sidebar collapsible="icon">
          <SidebarHeader className="border-b border-sidebar-border cursor-pointer" onClick={() => {
            navigate('/')

          }}>
            <div className="flex items-center gap-[8px] px-[8px] py-[8px]">
              <img className="h-[24px] w-[24px]" src={theme === 'dark' ? logoDark : logoLight} />
              <span className="font-semibold text-[16px] group-data-[collapsible=icon]:hidden">
                UnlimitedClips
              </span>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      tooltip="New Clips"
                      isActive={location.pathname === '/'}
                    >
                      <NavLink to="/">
                        <Video />
                        <span>New Clips</span>
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      tooltip="Library"
                      isActive={location.pathname === '/library'}
                    >
                      <NavLink to="/library">
                        <FileText />
                        <span>Library</span>
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>


                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      tooltip="License"
                      isActive={location.pathname === '/license'}
                    >
                      <NavLink to="/license">
                        <Key />
                        <span>Licenses</span>
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>



                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      tooltip="Chat"
                      isActive={location.pathname === '/chat'}
                    >
                      <NavLink to="/chat">
                        <MessageCircle />
                        <span>Chat</span>
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>


                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      tooltip="Support"
                      isActive={location.pathname === '/support'}
                    >
                      <NavLink to="/support">
                        <HelpCircle />
                        <span>Support</span>
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter className="border-t border-sidebar-border">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  tooltip="Settings"
                  isActive={location.pathname === '/settings'}
                >
                  <NavLink to="/settings">
                    <Settings />
                    <span>Settings</span>
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <main className="flex-1 overflow-auto">
          <div className="flex items-center gap-[8px] border-b border-border p-[8px]">
            <SidebarTrigger />

          </div>
          <div className="p-[16px]">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/videos" element={<VideosPage />} />
                <Route path="/library" element={<ProjectsPage />} />
                <Route path="/license" element={<LicensePage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="/support" element={<SupportPage />} />
                <Route path="/chat" element={<ChatPage />} />
              </Routes>
            </Suspense>
          </div>
        </main>
        <Tooltip id="global" />

      </SidebarProvider>
      <Toaster />


      <PricingModal open={false} onOpenChange={() => { }} />
    </>
  )
}

export default App
