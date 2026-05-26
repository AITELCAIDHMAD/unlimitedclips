import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar'
import { PricingModal } from '@renderer/modals/pricingModal'
import { FileText, Home, Settings, Video } from 'lucide-react'
import { lazy, Suspense, useState } from 'react'
import { NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { Tooltip } from 'react-tooltip'

// Lazy load pages
const HomePage = lazy(() => import('./pages/HomePage'))
const VideosPage = lazy(() => import('./pages/VideosPage'))
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'))
const SettingsPage = lazy(() => import('./pages/SettingsPage'))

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


  const [isPricingModalOpen, setIsPricingModalOpen] = useState(false)


  return (
    <>
      <SidebarProvider>
        <Sidebar collapsible="icon">
          <SidebarHeader className="border-b border-sidebar-border">
            <div className="flex items-center gap-[8px] px-[8px] py-[8px]">
              <Video className="h-[24px] w-[24px]" />
              <span className="font-semibold text-[16px] group-data-[collapsible=icon]:hidden">
                UnlimitedClips
              </span>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Navigation</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      tooltip="Home"
                      isActive={location.pathname === '/'}
                    >
                      <NavLink to="/">
                        <Home />
                        <span>Home</span>
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      tooltip="Videos"
                      isActive={location.pathname === '/videos'}
                    >
                      <NavLink to="/videos">
                        <Video />
                        <span>Videos</span>
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      tooltip="Projects"
                      isActive={location.pathname === '/projects'}
                    >
                      <NavLink to="/projects">
                        <FileText />
                        <span>Projects</span>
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
            <h1 className="text-[18px] font-semibold">
              {location.pathname === '/' && 'Dashboard'}
              {location.pathname === '/videos' && 'Videos'}
              {location.pathname === '/projects' && 'Projects'}
              {location.pathname === '/settings' && 'Settings'}
            </h1>
          </div>
          <div className="p-[16px]">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/videos" element={<VideosPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/settings" element={<SettingsPage />} />
              </Routes>
            </Suspense>
          </div>
        </main>
        <Tooltip id="global" />
      </SidebarProvider>


      <PricingModal open={isPricingModalOpen} onOpenChange={setIsPricingModalOpen} />
    </>
  )
}

export default App
