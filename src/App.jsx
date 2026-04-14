import Navbar from './components/Navbar.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Projects from './sections/Projects.jsx'
import Experience from './sections/Experience.jsx'
import Skills from './sections/Skills.jsx'
import Achievements from './sections/Achievements.jsx'
import Contact from './sections/Contact.jsx'

export default function App() {
  return (
    <div className="min-h-dvh bg-[var(--bg)]">
      <Navbar />
      <main>
        <Hero />

        {/* Skeleton sections (we'll build these next) */}
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Achievements />
        <Contact />
      </main>

      <footer className="relative mt-20 border-t border-[var(--border)] bg-[var(--bg)] py-12">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="flex flex-col gap-2 text-center sm:text-left">
              <span className="text-lg font-bold tracking-tight text-[var(--text-strong)]">
                Dheeraj Kadaru<span className="text-[var(--accent)]">.</span>
              </span>
              <p className="text-sm text-[var(--muted)]">
                Software Developer & ML Enthusiast
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 sm:justify-start">
              <a href="https://github.com/DheerajKadaru" target="_blank" rel="noopener noreferrer" className="text-[var(--muted)] transition-colors hover:text-[var(--accent)]">GitHub</a>
              <a href="https://www.linkedin.com/in/dheeraj-krishna-60ab55291/" target="_blank" rel="noopener noreferrer" className="text-[var(--muted)] transition-colors hover:text-[var(--accent)]">LinkedIn</a>
              <a href="https://leetcode.com/u/dheeraj_kadaru/" target="_blank" rel="noopener noreferrer" className="text-[var(--muted)] transition-colors hover:text-[var(--accent)]">LeetCode</a>
              <a href="mailto:dheerajkadaru16@gmail.com" className="text-[var(--muted)] transition-colors hover:text-[var(--accent)]">Email</a>
            </div>
          </div>
          
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] pt-8 text-xs text-[var(--muted)] sm:flex-row">
            <p>© {new Date().getFullYear()} Dheeraj Kadaru. All rights reserved.</p>
            <p>Built with precision using React & Framer Motion.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
