import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const EduCard = ({ degree, college, period, cgpa, color }) => {
  const [ref, visible] = useIntersectionObserver();
  return (
    <div ref={ref} className={`reveal ${visible ? 'visible' : ''} glass rounded-2xl p-5 flex items-start justify-between gap-4`}>
      <div>
        <p className="font-grotesk font-bold text-white text-sm">{degree}</p>
        <p className="text-xs text-slate-400 mt-0.5">{college}</p>
        <p className="text-xs font-code text-slate-500 mt-1">{period}</p>
      </div>
      <div className="flex-shrink-0 text-center">
        <div className="font-grotesk font-bold text-2xl" style={{ color }}>{cgpa}</div>
        <div className="text-xs text-slate-500">CGPA</div>
      </div>
    </div>
  );
};

const ExperienceCard = ({ title, org, period, location, color, points }) => {
  const [ref, visible] = useIntersectionObserver();
  return (
    <div ref={ref} className={`reveal ${visible ? 'visible' : ''} glass rounded-2xl p-6`}>
      <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
        <h4 className="font-grotesk font-bold text-white text-base">{title}</h4>
        <span className="text-xs font-code px-2 py-1 rounded-full flex-shrink-0"
          style={{ background: `${color}18`, color }}>{period}</span>
      </div>
      <p className="text-sm font-semibold mb-0.5" style={{ color }}>{org}</p>
      <p className="text-xs text-slate-500 mb-4 font-code">{location}</p>
      <ul className="space-y-2">
        {points.map((pt, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
            <span className="mt-0.5 flex-shrink-0" style={{ color }}>▸</span>
            {pt}
          </li>
        ))}
      </ul>
    </div>
  );
};

const Experience = () => {
  const [ref, visible] = useIntersectionObserver();

  const expPoints = [
    'Worked on multiple live client & company projects over 6 months in a professional corporate environment',
    'Built dynamic, reusable React.js UI components for real production applications',
    'Developed & consumed RESTful APIs using Node.js & Express.js; tested with Postman before deployment',
    'Managed code, branches & PRs on GitHub following Git workflows — commits, merges, code reviews',
    'Collaborated with clients to gather requirements & deliver features within deadlines',
  ];

  return (
    <section id="experience" className="relative py-24 z-10">
      <div className="max-w-6xl mx-auto px-6">
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''} mb-12`}>
          <p className="section-label mb-2">Where I've worked</p>
          <h2 className="font-grotesk font-bold text-4xl">
            Experience & <span className="gradient-text">Education</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Work */}
          <div>
            <h3 className="font-grotesk font-semibold text-lg text-slate-300 mb-6 flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-blue-500/20 flex items-center justify-center">💼</span>
              Work
            </h3>
            <ExperienceCard
              title="Full Stack Developer Intern"
              org="Talentrise Technokrate Pvt. Ltd."
              period="2025 – 2026 · 6 Months"
              location="Nagpur, India"
              color="#3B82F6"
              points={expPoints}
            />
          </div>

          {/* Education + Achievements */}
          <div>
            <h3 className="font-grotesk font-semibold text-lg text-slate-300 mb-6 flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-cyan-500/20 flex items-center justify-center">🎓</span>
              Education
            </h3>
            <div className="space-y-4">
              <EduCard
                degree="Master of Computer Applications (MCA)"
                college="GH Raisoni College of Engineering, Nagpur"
                period="2024 – 2026"
                cgpa="8.70"
                color="#06B6D4"
              />
              <EduCard
                degree="Bachelor of Computer Applications (BCA)"
                college="Kamla Nehru Mahavidyalaya"
                period="2021 – 2024"
                cgpa="7.50"
                color="#A78BFA"
              />
            </div>

            {/* Achievements */}
            <div className="mt-5 glass rounded-2xl p-5">
              <p className="font-grotesk font-semibold text-white mb-3 flex items-center gap-2">
                <span>🏆</span> Achievements & Activities
              </p>
              <ul className="space-y-2 text-sm text-slate-400">
                {[
                  'Co-ordinator & Member, Event Organizer Committee at GH Raisoni College',
                  'Successfully planned & managed multiple college-level events in Nagpur',
                  'Participated in Cultural Events including Dindi — teamwork & discipline',
                ].map((a, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-yellow-400 mt-0.5">▸</span>
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
