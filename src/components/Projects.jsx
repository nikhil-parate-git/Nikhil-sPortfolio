import { useState } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { projects } from '../data';

const ProjectCard = ({ project: p, delay }) => {
  const [ref, visible] = useIntersectionObserver();
  const [hovered, setHovered] = useState(false);

  return (
    <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`} style={{ transitionDelay: `${delay}ms` }}>
      <div
        className="glass rounded-2xl p-6 h-full transition-all duration-300 cursor-pointer"
        style={{
          borderColor: hovered ? `${p.color}40` : undefined,
          boxShadow: hovered ? `0 20px 40px ${p.glow}` : undefined,
          transform: hovered ? 'translateY(-4px)' : undefined,
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-2xl">{p.emoji}</span>
              <span
                className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold"
                style={{ background: `${p.color}18`, color: p.color }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                LIVE
              </span>
            </div>
            <h3 className="font-grotesk font-bold text-xl text-white">{p.title}</h3>
            <p className="text-xs font-code text-slate-500 mt-0.5">{p.tag}</p>
          </div>
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200"
            style={{ background: `${p.color}18`, color: p.color }}
          >
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
            </svg>
          </a>
        </div>

        {/* Description */}
        <p className="text-slate-400 text-sm leading-relaxed mb-4">{p.desc}</p>

        {/* Features */}
        <ul className="space-y-1.5 mb-5">
          {p.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm text-slate-300">
              <span className="mt-0.5 flex-shrink-0" style={{ color: p.color }}>▸</span>
              {f}
            </li>
          ))}
        </ul>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
          {p.stack.map((s) => (
            <span
              key={s}
              className="px-2 py-0.5 rounded text-xs font-code"
              style={{ background: `${p.color}12`, color: p.color }}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const [ref, visible] = useIntersectionObserver();
  return (
    <section id="projects" className="relative py-24 z-10">
      <div className="max-w-6xl mx-auto px-6">
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''} mb-12`}>
          <p className="section-label mb-2">What I've built</p>
          <h2 className="font-grotesk font-bold text-4xl mb-3">
            Live <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-slate-400 max-w-lg">
            <span className="text-green-400 font-semibold">5 deployed apps</span> — not just portfolio pieces.
            Real users. Real traffic. Real impact.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
