interface ProjectsPageProps {}

function ProjectsPage(_props: ProjectsPageProps): React.JSX.Element {
  return (
    <div className="flex flex-col gap-[16px]">
      <div className="flex items-center justify-between">
        <h1 className="text-[32px] font-bold">Projects</h1>
      </div>
      <div className="rounded-lg border border-border bg-card p-[24px]">
        <p className="text-muted-foreground">Your projects will appear here.</p>
      </div>
    </div>
  )
}

export default ProjectsPage
