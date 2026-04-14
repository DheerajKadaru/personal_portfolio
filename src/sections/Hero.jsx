import { motion } from 'framer-motion'
import Container from '../components/Container.jsx'
import Button from '../components/Button.jsx'
import profileImg from '../assets/background.png'
import HexProfile from '../components/HexProfile.jsx'

const ease = [0.22, 1, 0.36, 1]

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="hero-grid absolute inset-0 opacity-[0.28]" />
        <div className="hero-glow absolute -top-24 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full blur-3xl" />
      </div>

      <Container className="relative py-20 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-10">
          <motion.div
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.08 } },
            }}
          >
            {/**/}

            <motion.h1
              variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.6, ease }}
              className="mt-6 text-balance text-4xl font-bold tracking-tight text-[var(--text-strong)] sm:text-5xl lg:text-6xl"
            >
              Kadaru Ganga{' '}
              <span className="text-[var(--muted)]">Dheeraj Krishna</span>
            </motion.h1>

            <motion.p
              variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.55, ease }}
              className="mt-4 text-pretty text-lg leading-8 text-[var(--text)] sm:text-[18px]"
            >
              Software Developer{' '}
              <span className="text-[var(--muted)]">|</span> ML Enthusiast{' '}
              <span className="text-[var(--muted)]">|</span> Problem Solver
            </motion.p>

            <motion.p
              variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.55, ease }}
              className="mt-6 max-w-xl text-[16px] leading-7 text-[var(--muted)]"
            >
              I build pragmatic products—clean UIs, reliable backend systems, and
              ML-powered features. Currently focused on strengthening fundamentals
              through DSA and shipping projects end-to-end.
            </motion.p>

            <motion.div
              variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.55, ease }}
              className="mt-10 flex flex-col gap-3 sm:flex-row"
            >
              <Button href="#projects">View Projects</Button>
              <Button variant="secondary" href="#contact">
                Contact Me
              </Button>
              <Button
                variant="secondary"
                href="/Dheeraj_Krishna.pdf"
                className="group !bg-transparent !ring-[var(--accent)] !text-[var(--accent)] hover:!bg-[var(--accent)] hover:!text-white"
                download
              >
                <span>Resume</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 15 15"
                  fill="currentColor"
                  className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                >
                  <path
                    fillRule="evenodd"
                    d="Style: 10 3a.75.75 0 01.75.75v10.638l3.96-4.158a.75.75 0 111.08 1.04l-5.25 5.5a.75.75 0 01-1.08 0l-5.25-5.5a.75.75 0 111.08-1.04l3.96 4.158V3.75A.75.75 0 0110 3z"
                    clipRule="evenodd"
                  />
                </svg>
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease, delay: 0.1 }}
            className="relative"
          >
            <HexProfile
              src={profileImg}
              alt="Kadaru Ganga Dheeraj Krishna"
              className="lg:ml-auto"
            />

            <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-[rgba(139,92,246,0.12)] blur-3xl" />
            <div className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full bg-[rgba(59,130,246,0.12)] blur-3xl" />
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

