import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'
import LiveProjectButton from '../components/LiveProjectButton'
import { projects, type Project } from '../data/projects'

type ProjectCardProps = {
  project: Project
  index: number
  totalCards: number
  progress: MotionValue<number>
}

function ProjectCard({ project, index, totalCards, progress }: ProjectCardProps) {
  const targetScale = 1 - (totalCards - 1 - index) * 0.03
  const rangeStart = index / totalCards
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale])

  return (
    <div className="sticky top-14 h-auto min-h-[62vh] sm:top-24 sm:min-h-[75vh] sm:h-[85vh] md:top-32">
      <motion.article
        style={{
          scale,
          top: index * 16,
        }}
        className="relative flex h-full flex-col gap-3 rounded-[22px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-3 sm:gap-5 sm:rounded-[50px] sm:p-6 md:gap-6 md:rounded-[60px] md:p-8"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <div className="flex min-w-0 items-center gap-3 sm:gap-5 md:gap-6">
            <span
              className="shrink-0 font-black leading-none text-[#D7E2EA]"
              style={{ fontSize: 'clamp(2.25rem, 10vw, 140px)' }}
            >
              {project.number}
            </span>
            <div className="flex min-w-0 flex-col justify-center gap-0.5">
              <span
                className="font-light uppercase tracking-wider text-[#D7E2EA] opacity-70"
                style={{ fontSize: 'clamp(0.7rem, 1.2vw, 1rem)' }}
              >
                {project.category}
              </span>
              <h3
                className="break-words font-medium uppercase leading-tight text-[#D7E2EA]"
                style={{ fontSize: 'clamp(0.95rem, 2.2vw, 2.1rem)' }}
              >
                {project.name}
              </h3>
            </div>
          </div>
          <LiveProjectButton className="w-full shrink-0 justify-center sm:w-auto" />
        </div>

        <div className="min-h-[220px] flex-1 overflow-hidden rounded-[18px] sm:min-h-0 sm:rounded-[40px] md:rounded-[50px]">
          <img
            src={project.image}
            alt={project.name}
            className="h-full min-h-[220px] w-full object-cover object-center sm:min-h-0"
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        </div>
      </motion.article>
    </div>
  )
}

export default function ProjectsSection() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative z-10 bg-[#0C0C0C] px-3 pb-20 pt-14 sm:px-8 sm:pb-32 sm:pt-24 md:px-10 md:pt-32"
    >
      <h2
        className="hero-heading mb-10 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28"
        style={{ fontSize: 'clamp(2.5rem, 12vw, 160px)' }}
      >
        Project
      </h2>

      <div className="relative mx-auto max-w-6xl">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            totalCards={projects.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  )
}
