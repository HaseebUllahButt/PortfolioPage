'use client'

import Navigation from '@/components/Navigation'
import ProjectCard from '@/components/ProjectCard'
import SocialLinks from '@/components/SocialLinks'
import ThemeToggle from '@/components/ThemeToggle'

export default function Home() {
  return (
    <div style={{ minHeight: '100vh' }}>
      <ThemeToggle />
      <Navigation />

      <main className="notepad-container" style={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingBottom: '5rem' }}>
        {/* Hero Section */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="notepad-card">
            <p style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <span>
                <span className="terminal-prefix">&gt;</span> hello, welcome to my portfolio.
              </span>
              <span className="terminal-comment">
                // a collection of work, thoughts, and experiments
              </span>
            </p>
          </div>
        </section>

        <div className="notepad-divider" />

        {/* Projects Section */}
        <section id="projects" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <h2 className="typewriter-text" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.25rem' }}>
            <span className="terminal-prefix">→</span> work
          </h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <ProjectCard
              projectName="Maps"
              description="learn using mindmaps and AI "
              demoLink="https://mindmaps-eosin.vercel.app/"
            />

            <ProjectCard
              projectName="Rethinking Prosperity"
              description="exposing what GDP can't measure"
              demoLink="https://dv-proejct.vercel.app/"
            />

            <ProjectCard
              projectName="[Project Name 3]"
              description="[One-line description of what this project does]"
              demoLink="#"
            />
          </div>
        </section>

        <div className="notepad-divider" />

        {/* Contact Section */}
        <section id="contact" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <h2 className="typewriter-text" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.25rem' }}>
            <span className="terminal-prefix">→</span> interact further
          </h2>
          
          <SocialLinks
            githubUrl="https://github.com/HaseebUllahButt/"
            linkedinUrl="https://www.linkedin.com/in/haseeb-ullah-a07301285/"
            emailAddress="haseebullahbutt07@gmail.com"
          />

          <div className="notepad-card">
            <p style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', fontSize: '0.875rem' }}>
              <span className="terminal-comment">
                // feel free to reach out for collaborations or inquiries
              </span>
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer-border" style={{
        paddingTop: '2rem',
        paddingBottom: '2rem',
        marginTop: '5rem',
        textAlign: 'center',
        fontSize: '0.875rem',
      }}>
        <div className="notepad-container" style={{ color: 'var(--color-muted-light)' }}>
          <style>{`
            html.dark footer {
              color: var(--color-muted-dark);
            }
          `}</style>
          <p>Fin.</p>
        </div>
      </footer>
    </div>
  )
}
