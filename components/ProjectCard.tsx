interface ProjectCardProps {
  projectName: string
  description: string
  demoLink?: string
}

export default function ProjectCard({
  projectName,
  description,
  demoLink,
}: ProjectCardProps) {
  return (
    <div className="notepad-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div>
        <h3 className="typewriter-text" style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span className="terminal-prefix">→</span> {projectName || '[Project Name]'}
        </h3>
        <p className="terminal-comment" style={{ marginBottom: 0, minHeight: 'auto' }}>
          {description || '[One-line project description]'}
        </p>
      </div>
      
      {demoLink && (
        <div style={{ display: 'flex', paddingTop: '1rem', borderTop: '1px dotted rgb(209, 213, 219)' }}>
          <style>{`
            html.dark .notepad-card > div {
              border-top-color: rgb(48, 54, 61);
            }
          `}</style>
          <a
            href={demoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="demo-button"
          >
            → visit
          </a>
        </div>
      )}
    </div>
  )
}
