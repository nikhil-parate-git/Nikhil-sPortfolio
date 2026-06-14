import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { skills } from '../data';

const SkillCard = ({ cat, delay }) => {
  const [ref, visible] = useIntersectionObserver();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'visible' : ''} glass glass-hover rounded-2xl p-6`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex items-center gap-3 mb-4">
        <span className="text-2xl">{cat.icon}</span>
        <span className="font-grotesk font-semibold text-white text-base">{cat.label}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {cat.skills.map((s) => (
          <span key={s} className="skill-pill">{s}</span>
        ))}
      </div>
    </div>
  );
};

const Skills = () => {
  const [ref, visible] = useIntersectionObserver();
  return (
    <section id="skills" className="relative py-24 z-10">
      <div className="max-w-6xl mx-auto px-6">
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''} mb-12`}>
          <p className="section-label mb-2">What I work with</p>
          <h2 className="font-grotesk font-bold text-4xl mb-3">
            Tech <span className="gradient-text">Stack</span>
          </h2>
          <p className="text-slate-400 max-w-lg">
            Tools and technologies I use to build fast, scalable, and maintainable full-stack applications.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((cat, i) => (
            <SkillCard key={cat.label} cat={cat} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
