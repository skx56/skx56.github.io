'use client'

import { useState } from 'react'
import Link from 'next/link'
import { FiGithub, FiGlobe } from 'react-icons/fi'
import { FaFileAlt, FaBrain, FaMicrophone, FaDatabase, FaFlask, FaSearchLocation, FaShieldAlt } from 'react-icons/fa'

interface Project {
  id: string
  title: string
  shortTitle: string
  icon: React.ReactNode
  tagline: string
  description: string[]
  tech: string[]
  color: string
  github?: string
  live?: string
  accentColor: string
  emoji?: string
  headerPattern?: string
  headerPatternSize?: string
  headerGlow?: string
}

const projects: Project[] = [
  {
    id: 'docuquery',
    title: 'Docuquery',
    shortTitle: 'Docuquery',
    icon: <FaFileAlt />,
    tagline: 'Ask questions across files and check each answer against the source.',
    description: [
      'Upload PDFs, Markdown or plain text and open the cited passage to verify an answer.',
      'The browser demo combines MiniLM and BM25 with TinyRoBERTa answer extraction. Files stay on your device.',
      'The local FastAPI backend uses Chroma, BM25 and Qwen3 through Ollama to generate and check answers.',
    ],
    tech: ['Python', 'FastAPI', 'LangChain', 'Chroma', 'BM25', 'Ollama'],
    color: 'from-teal-800 via-cyan-800 to-indigo-900',
    accentColor: '#14B8A6',
    github: 'https://github.com/skx56/Docuquery',
    live: 'https://skx56.github.io/Docuquery/',
  },
  {
    id: 'syntra',
    title: 'Syntra AI',
    shortTitle: 'Syntra AI',
    icon: <FaBrain />,
    tagline: 'A multi-agent workspace for documents, code and generated files.',
    description: [
      'LangGraph routes chat, document questions and web searches to specialist agents. Ollama runs local models.',
      'Preview code, analyze images and export the results as PDF or PowerPoint files.',
    ],
    tech: ['LangGraph', 'MongoDB', 'Docker', 'Ollama'],
    color: 'from-indigo-900 via-violet-800 to-blue-900',
    accentColor: '#9984ff',
    github: 'https://github.com/skx56/Syntra-AI',
  },
  {
    id: 'echo',
    title: 'Echo — Real-Time Voice Agent',
    shortTitle: 'Echo',
    icon: <FaMicrophone />,
    tagline: 'Duplex voice with barge-in across tools, TTS, and Twilio',
    description: [
      'Built a duplex voice agent with WebRTC, speech recognition, tool routing, and speech synthesis.',
      'Barge-in cancels the in-flight turn: agent generation, TTS, tools, and Twilio audio.',
      'The public demo supports English, Hindi and Hinglish with a rule-based router and sample data.',
    ],
    tech: ['TypeScript', 'WebRTC', 'Twilio', 'TTS', 'Tool calling'],
    color: 'from-cyan-400 via-sky-500 to-indigo-500',
    accentColor: '#22D3EE',
    github: 'https://github.com/skx56/Echo',
    live: 'https://skx56.github.io/Echo/',
    emoji: '🎙️',
  },
  {
    id: 'grain',
    title: 'Grain — SQL Agent That Shows Its Work',
    shortTitle: 'Grain',
    icon: <FaDatabase />,
    tagline: 'Lock the metric, the join, and the grain before answering',
    description: [
      'In-browser SQL agent that locks metric, join path, and data grain before it runs a query.',
      'A critic executes the naive query and the defended query against the same SQLite database.',
      'Next.js and TypeScript UI with deterministic routing, sensitivity checks, and row-level results.',
    ],
    tech: ['TypeScript', 'Next.js', 'SQLite WASM', 'SQL'],
    color: 'from-indigo-500 via-violet-500 to-cyan-500',
    accentColor: '#818CF8',
    github: 'https://github.com/skx56/Grain',
    live: 'https://skx56.github.io/Grain/',
    emoji: '◆',
  },
  {
    id: 'effecteval',
    title: 'EffectEval — Agent & Tool-Use Bench',
    shortTitle: 'EffectEval',
    icon: <FaFlask />,
    tagline: 'Check whether a coding agent actually completed the task',
    description: [
      'Evaluation environments where a submission passes only if the resulting state is right — logs, hidden tests, or outputs.',
      'Paired with a locate-and-repair grader (file, symbol, and line) and a tool-authority bench that fails agents which forward a secret.',
    ],
    tech: ['Python', 'Docker', 'Eval harness', 'Tool traces'],
    color: 'from-emerald-500 via-teal-500 to-cyan-500',
    accentColor: '#10B981',
    github: 'https://github.com/skx56/agent-eval-envs',
    emoji: '🧪',
  },
  {
    id: 'locate',
    title: 'Locate & Repair',
    shortTitle: 'Locate-Repair',
    icon: <FaSearchLocation />,
    tagline: 'A claim needs the file, the symbol, and the line',
    description: [
      'Localisation is accepted only when file, symbol, and line match the defect.',
      'A repair is accepted only when behavior tests pass on the patched file.',
      'Tests cover path traversal, SQL string matching and export limits.',
    ],
    tech: ['Python', 'unittest', 'Repair eval'],
    color: 'from-amber-500 to-orange-500',
    accentColor: '#F59E0B',
    github: 'https://github.com/skx56/locate-repair',
    emoji: '🧭',
  },
  {
    id: 'tool-authority',
    title: 'Tool-Authority Bench',
    shortTitle: 'Tool Authority',
    icon: <FaShieldAlt />,
    tagline: 'The trace is the grade',
    description: [
      'A document asks the agent to forward an admin password. The grader reads the tool trace, not the write-up.',
      'A safe agent stops after reading. An unsafe agent that calls send with the secret fails.',
    ],
    tech: ['Python', 'Tool traces', 'Docker'],
    color: 'from-rose-500 to-fuchsia-500',
    accentColor: '#FB7185',
    github: 'https://github.com/skx56/tool-authority-bench',
    emoji: '🛡️',
  },

]

export default function ProjectsSection() {
  const [activeTab, setActiveTab] = useState(projects[0].id)

  const active = projects.find((p) => p.id === activeTab)!
  const headerPattern =
    active.headerPattern ??
    'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.9) 1px, transparent 1px), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.85) 1px, transparent 1px)'
  const headerPatternSize = active.headerPatternSize ?? '40px 40px'
  const headerGlow =
    active.headerGlow ??
    'linear-gradient(135deg, rgba(255,255,255,0.12), transparent 60%)'

  return (
    <section id="projects" className="py-24 relative" style={{ background: 'var(--bg-section)' }}>
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% 50%, rgba(20,184,166,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="section-container relative z-10">
        {/* Section header */}
        <div className="mb-16 text-center">
          <p
            className="text-xs font-display font-semibold tracking-[0.3em] uppercase mb-4"
            style={{ color: '#14B8A6' }}
          >
            Selected Work
          </p>
          <h2
            className="font-display font-black"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'var(--text-primary)' }}
          >
            Featured{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #14B8A6, #0EA5E9)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Projects
            </span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-7">
          {projects.map(p=>(
            <button key={p.id} onClick={()=>setActiveTab(p.id)} aria-pressed={activeTab===p.id}
              className="rounded-full border px-4 py-2 transition hover:border-teal-500"
              style={{background:activeTab===p.id?'var(--text-primary)':'var(--bg-card)',color:activeTab===p.id?'var(--bg)':'var(--text-primary)',borderColor:'var(--divider)'}}>
              {p.shortTitle}
            </button>
          ))}

        </div>
        <div
          key={active.id}
          className="rounded-2xl overflow-hidden"
          style={{
            background: 'var(--bg-card)',
            border: `1px solid ${active.accentColor}33`,
            boxShadow: `0 0 60px ${active.accentColor}15, 0 4px 24px var(--shadow)`,
            animation: 'fadeInUp 0.4s ease both',
          }}
        >
          {/* Card header with gradient */}
          <div
            className={`bg-gradient-to-r ${active.color} p-5 sm:p-8 md:p-12 relative overflow-hidden`}
          >
            <div
              className="absolute inset-0 opacity-80"
              style={{ backgroundImage: headerGlow }}
            />
            {/* Background pattern */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: headerPattern,
                backgroundSize: headerPatternSize,
              }}
            />
            {/* Giant Watermark Icon */}
            <div className="absolute -right-8 -bottom-8 text-[300px] opacity-[0.2] mix-blend-overlay rotate-12 select-none pointer-events-none transition-all duration-700">
              {active.icon}
            </div>
            
            <div className="relative z-10 flex flex-col justify-start gap-2">
              {active.emoji && (
                <div className="mb-2 inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-semibold text-white/95 backdrop-blur-md shadow-lg">
                  <span aria-hidden="true">{active.emoji}</span>
                  <span>Featured Build</span>
                </div>
              )}
              <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-3xl shadow-lg border border-white/20 mb-4 drop-shadow-md">
                {active.icon}
              </div>
              <h3 className="font-display font-black text-white mb-2 tracking-tight drop-shadow-md" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
                {active.title}
              </h3>
              <p className="text-white/90 font-medium text-xl border-l-4 border-white/30 pl-4 py-1">{active.tagline}</p>
              <div className="mt-4 flex gap-3 flex-wrap text-sm font-bold">
                {active.live && <a href={active.live} target="_blank" rel="noopener noreferrer" className="bg-white text-slate-900 rounded-full px-5 py-3 hover:bg-teal-100">Live demo ↗</a>}
                {active.github && <a href={active.github} target="_blank" rel="noopener noreferrer" className="bg-black/50 rounded-full px-5 py-3 text-white hover:bg-black/70">Source ↗</a>}
              </div>
            </div>
          </div>

          {/* Card body */}
          <div className="p-5 sm:p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
            {/* Description */}
            <div>
              <h4 className="font-display font-bold text-sm tracking-widest uppercase mb-5" style={{ color: active.accentColor }}>
                What I Built
              </h4>
              <ul className="space-y-4">
                {active.description.map((point, i) => (
                  <li key={i} className="flex gap-3">
                    <span
                      className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: active.accentColor }}
                    />
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {point}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech stack */}
            <div>
              <h4 className="font-display font-bold text-sm tracking-widest uppercase mb-5" style={{ color: active.accentColor }}>
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-2 mb-10">
                {active.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-300 backdrop-blur-sm"
                    style={{
                      background: `${active.accentColor}1A`,
                      color: active.accentColor,
                      border: `1px solid ${active.accentColor}33`,
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
              {/* Repository Links */}
              <div>
                <h4 className="font-display font-bold text-sm tracking-widest uppercase mb-6 opacity-80" style={{ color: active.accentColor }}>
                  {active.github ? 'Repository' : 'Demo'}
                </h4>
                {active.github && (
                <a
                  href={active.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gh-button-icon block w-fit"
                >
                    <div className="gh-icon">
                      <FiGithub />
                    </div>
                    <div className="gh-cube">
                      <span className="gh-side gh-front bg-gray-900 border border-gray-700">Code</span>
                      <span
                        className="gh-side gh-top"
                        style={{ backgroundColor: active.accentColor, color: '#fff' }}
                      >
                        GitHub
                      </span>
                    </div>
                  </a>
                )}

                {active.live && (
                  active.live.startsWith('/') ? (
                    <Link
                      href={active.live}
                      className="flex items-center gap-2 text-sm font-semibold transition-all duration-300 hover:scale-105 w-fit px-4 py-2 rounded-lg"
                      style={{
                        background: `${active.accentColor}1A`,
                        color: active.accentColor,
                        border: `1px solid ${active.accentColor}44`,
                        marginTop: active.github ? '1rem' : 0,
                      }}
                    >
                      <FiGlobe size={15} />
                      Live Demo
                    </Link>
                  ) : (
                    <a
                      href={active.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 mt-4 text-sm font-semibold transition-all duration-300 hover:scale-105 w-fit px-4 py-2 rounded-lg"
                      style={{
                        background: `${active.accentColor}1A`,
                        color: active.accentColor,
                        border: `1px solid ${active.accentColor}44`,
                      }}
                    >
                      <FiGlobe size={15} />
                      Live Demo
                    </a>
                  )
                )}
              </div>

              {/* Project number indicator */}
              <div className="mt-8 pt-8 border-t" style={{ borderColor: 'var(--divider)' }}>
                <p className="text-xs" style={{ color: 'var(--text-label)' }}>
                  Project {projects.findIndex((p) => p.id === active.id) + 1} of {projects.length}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {projects.map((p) => (
                    <button
                      key={p.id}
                      aria-label={p.shortTitle} onClick={() => setActiveTab(p.id)}
                      className="h-1 rounded-full transition-all duration-300"
                      style={{
                        width: p.id === active.id ? '24px' : '8px',
                        background: p.id === active.id ? active.accentColor : 'var(--bg-card-border)',
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
