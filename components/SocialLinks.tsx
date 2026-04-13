interface SocialLinksProps {
  githubUrl: string
  linkedinUrl: string
  emailAddress: string
}

export default function SocialLinks({
  githubUrl,
  linkedinUrl,
  emailAddress,
}: SocialLinksProps) {
  return (
    <div className="notepad-card">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h3 className="typewriter-text" style={{ fontSize: '1.125rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span className="terminal-prefix">→</span> connect
        </h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingTop: '0.5rem' }}>
          <a
            href={githubUrl || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="notepad-link"
            style={{ fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <span>[github]</span>
            <span className="terminal-comment" style={{ fontSize: '0.75rem' }}>
              {githubUrl || '[your-github-url]'}
            </span>
          </a>
          
          <a
            href={linkedinUrl || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="notepad-link"
            style={{ fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <span>[linkedin]</span>
            <span className="terminal-comment" style={{ fontSize: '0.75rem' }}>
              {linkedinUrl || '[your-linkedin-url]'}
            </span>
          </a>
          
          <a
            href={`mailto:${emailAddress}`}
            className="notepad-link"
            style={{ fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <span>[email]</span>
            <span className="terminal-comment" style={{ fontSize: '0.75rem' }}>
              {emailAddress || '[your-email@example.com]'}
            </span>
          </a>
        </div>
      </div>
    </div>
  )
}
