import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Dialog, DialogBody, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { PreviewVideo } from '@renderer/components/PreviewVideo'
import { useAppStore } from '@renderer/context/zustend'
import { Calendar, Edit2, Play, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  createdAt: string
  updatedAt: string
  path: string
  clips: {
    id: string
    title: string
    description: string
    tags: string[]
    createdAt: string
    updatedAt: string
    path: string
  }[]
}

interface ProjectsPageProps { }

function ProjectsPage(_props: ProjectsPageProps): React.JSX.Element {
  const navigate = useNavigate()
  const { projects, setProjects } = useAppStore()

  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [editForm, setEditForm] = useState({ title: '', description: '' })
  const [deleteConfirm, setDeleteConfirm] = useState<Project | null>(null)
  const [previewProject, setPreviewProject] = useState<Project | null>(null)

  const handleAddProject = (): void => {
    navigate('/')
  }

  const handleEditOpen = (project: Project): void => {
    setEditingProject(project)
    setEditForm({ title: project.title, description: project.description })
  }

  const handleEditSave = (): void => {
    if (!editingProject) return

    const updatedProjects = projects.map(p =>
      p.id === editingProject.id
        ? { ...p, title: editForm.title, description: editForm.description, updatedAt: new Date().toISOString() }
        : p
    )

    setProjects(updatedProjects)
    setEditingProject(null)
  }

  const handleDeleteConfirm = (project: Project): void => {
    setDeleteConfirm(project)
  }

  const handleDelete = (): void => {
    if (!deleteConfirm) return

    const updatedProjects = projects.filter(p => p.id !== deleteConfirm.id)
    setProjects(updatedProjects)
    setDeleteConfirm(null)
  }

  const handlePreviewOpen = (project: Project): void => {
    setPreviewProject(project)
  }

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date)
  }

  return (
    <div className="flex flex-col gap-[16px]">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-[8px]">
          <h1 className="text-[32px] font-bold">Projects</h1>
          <p className="text-[14px] text-muted-foreground">Manage your projects and clips</p>
        </div>
        <Button onClick={handleAddProject}>
          <Plus className="h-[16px] w-[16px]" />
          Add Project
        </Button>
      </div>

      {projects.length === 0 ? (
        <div className="rounded-lg border border-border bg-card p-[48px] text-center">
          <div className="flex flex-col items-center gap-[16px]">
            <div className="h-[64px] w-[64px] rounded-full bg-muted flex items-center justify-center">
              <Plus className="h-[32px] w-[32px] text-muted-foreground" />
            </div>
            <div>
              <h3 className="text-[18px] font-semibold mb-[8px]">No projects yet</h3>
              <p className="text-muted-foreground mb-[16px]">Get started by creating your first project</p>
              <Button onClick={handleAddProject}>
                <Plus className="h-[16px] w-[16px]" />
                Create Project
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[16px]">
          {projects.map((project) => (
            <Card key={project.id} className="flex flex-col overflow-hidden hover:shadow-lg transition-shadow">
              <div
                className="relative w-full bg-gradient-to-br from-gray-900 to-gray-800 cursor-pointer group"
                style={{ aspectRatio: '16/9' }}
                onClick={() => handlePreviewOpen(project)}
              >
                {project.clips.length > 0 && project.clips[0].path ? (
                  <video
                    src={project.clips[0].path}
                    className="w-full h-full object-cover"
                    muted
                    loop
                    onMouseEnter={(e) => (e.target as HTMLVideoElement).play()}
                    onMouseLeave={(e) => (e.target as HTMLVideoElement).pause()}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Play className="h-[48px] w-[48px] text-gray-600" />
                  </div>
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="bg-white/90 dark:bg-black/90 rounded-full p-[16px]">
                    <Play className="h-[32px] w-[32px]" />
                  </div>
                </div>
                <div className="absolute top-[8px] right-[8px] bg-black/60 text-white text-[12px] px-[8px] py-[4px] rounded-md">
                  {project.clips.length} clip{project.clips.length !== 1 ? 's' : ''}
                </div>
              </div>

              <CardContent className="flex-1 p-[16px]">
                <h3 className="text-[18px] font-semibold mb-[8px] line-clamp-2">
                  {project.title}
                </h3>
                <p className="text-[14px] text-muted-foreground mb-[12px] line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-col gap-[4px] text-[12px] text-muted-foreground">
                  <div className="flex items-center gap-[6px]">
                    <Calendar className="h-[12px] w-[12px]" />
                    <span>Created: {formatDate(project.createdAt)}</span>
                  </div>
                  <div className="flex items-center gap-[6px]">
                    <Calendar className="h-[12px] w-[12px]" />
                    <span>Updated: {formatDate(project.updatedAt)}</span>
                  </div>
                </div>
              </CardContent>

              <CardFooter className="p-[16px] pt-0 flex gap-[8px]">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => handleEditOpen(project)}
                >
                  <Edit2 className="h-[14px] w-[14px]" />
                  Edit
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDeleteConfirm(project)}
                >
                  <Trash2 className="h-[14px] w-[14px]" />
                  Delete
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {/* Edit Modal */}
      <Dialog open={!!editingProject} onOpenChange={(open) => !open && setEditingProject(null)}>
        <DialogContent onClose={() => setEditingProject(null)} className="max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Project</DialogTitle>
          </DialogHeader>
          <DialogBody className="space-y-[16px]">
            <div className="space-y-[8px]">
              <Label htmlFor="edit-title">Title</Label>
              <Input
                id="edit-title"
                value={editForm.title}
                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                placeholder="Project title"
              />
            </div>
            <div className="space-y-[8px]">
              <Label htmlFor="edit-description">Description</Label>
              <Textarea
                id="edit-description"
                value={editForm.description}
                onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                placeholder="Project description"
                rows={4}
              />
            </div>
          </DialogBody>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingProject(null)}>
              Cancel
            </Button>
            <Button onClick={handleEditSave}>
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Modal */}
      <Dialog open={!!deleteConfirm} onOpenChange={(open) => !open && setDeleteConfirm(null)}>
        <DialogContent onClose={() => setDeleteConfirm(null)} className="max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Delete Project</DialogTitle>
          </DialogHeader>
          <DialogBody>
            <p className="text-[14px]">
              Are you sure you want to delete <strong>{deleteConfirm?.title}</strong>?
              This will permanently delete the project and all {deleteConfirm?.clips.length || 0} of its clips.
            </p>
            <p className="text-[14px] text-destructive mt-[12px]">
              This action cannot be undone.
            </p>
          </DialogBody>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteConfirm(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete Project
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Preview Modal */}
      <Dialog open={!!previewProject} onOpenChange={(open) => !open && setPreviewProject(null)}>
        <DialogContent onClose={() => setPreviewProject(null)} className="max-w-[90vw] w-[1200px]">
          <DialogHeader>
            <div>
              <DialogTitle className="text-[24px] mb-[8px]">{previewProject?.title}</DialogTitle>
              <p className="text-[14px] text-muted-foreground">{previewProject?.description}</p>
            </div>
          </DialogHeader>
          <DialogBody className="max-h-[70vh] overflow-y-auto">
            {previewProject && (
              <PreviewVideo
                videoClips={previewProject.clips.map(clip => clip.path)}
              />
            )}
          </DialogBody>
          <DialogFooter>
            <Button variant="outline" onClick={() => setPreviewProject(null)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default ProjectsPage
