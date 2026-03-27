import { Suspense, lazy, useState, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { View, Preload } from '@react-three/drei'
import Navbar from './components/Navbar'
import { StarBackground } from './components/StarBackground'
import CustomCursor from './components/CustomCursor'
import CaseStudyModal from './components/CaseStudyModal'

// Lazy load heavy sections
const Hero = lazy(() => import('./sections/Hero'))
const About = lazy(() => import('./sections/About'))
const Skills = lazy(() => import('./sections/Skills'))
const Projects = lazy(() => import('./sections/Projects'))
const GitHubActivity = lazy(() => import('./sections/GitHubActivity'))
const Journey = lazy(() => import('./sections/Journey'))
const Contact = lazy(() => import('./sections/Contact'))

// Loading Placeholder
const Loader = () => (
  <div className="w-full h-screen flex items-center justify-center bg-darker">
    <div className="w-20 h-20 border-t-4 border-primary rounded-full animate-spin" />
  </div>
)

function App() {
  const rootRef = useRef<HTMLElement>(null!)
  const [selectedProject, setSelectedProject] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleOpenCaseStudy = (project: any) => {
    setSelectedProject(project)
    setIsModalOpen(true)
  }

  return (
    <main ref={rootRef} className="relative min-h-screen bg-darker selection:bg-primary/30 overflow-x-hidden">
      <CustomCursor />

      {/* Global WebGL Context */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Canvas
          eventSource={rootRef}
          shadows
          camera={{ position: [0, 0, 5], fov: 50 }}
          dpr={[1, 2]} // Optimize for high DPI screens
        >
          <Suspense fallback={null}>
            <StarBackground />
            <View.Port />
            <Preload all />
          </Suspense>
        </Canvas>
      </div>

      <Navbar />

      <div className="relative z-10 w-full overflow-hidden">
        <Suspense fallback={<Loader />}>
          <Hero />
          <About />
          <Skills />
          <Projects onOpenCaseStudy={handleOpenCaseStudy} />
          <GitHubActivity />
          <Journey />
          <Contact />
        </Suspense>

        <footer className="py-12 px-6 text-center border-t border-white/5 bg-darker">
          <p className="text-slate-500 text-sm font-mono tracking-widest uppercase mb-2">
            Designed & Built by the Developer Ecosystem © 2026
          </p>
          <p className="text-slate-600 text-[10px] font-mono uppercase tracking-[0.2em]">
            Designed by Hamed Abdelrahman | Built dynamically using Google Antigravity
          </p>
        </footer>
      </div>

      <CaseStudyModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </main>
  )
}

export default App
