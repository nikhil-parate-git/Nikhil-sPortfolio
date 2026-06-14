import { useState } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { contactLinks } from '../data';

const ContactCard = ({ icon, label, val, href, color }) => {
  const [ref, visible] = useIntersectionObserver();
  const [hovered, setHovered] = useState(false);
  return (
    <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="glass rounded-2xl p-6 flex flex-col items-center text-center transition-all duration-300 block"
        style={{
          borderColor: hovered ? `${color}40` : undefined,
          boxShadow: hovered ? `0 20px 40px ${color}20` : undefined,
          transform: hovered ? 'translateY(-4px)' : undefined,
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <span className="text-3xl mb-3">{icon}</span>
        <span className="font-grotesk font-semibold text-white text-sm mb-1">{label}</span>
        <span className="text-xs font-code text-slate-500 break-all">{val}</span>
      </a>
    </div>
  );
};

const Contact = () => {
  const [ref, visible] = useIntersectionObserver();
  return (
    <section id="contact" className="relative py-24 z-10">
      <div className="max-w-6xl mx-auto px-6">
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''} text-center mb-12`}>
          <p className="section-label mb-2">Get in touch</p>
          <h2 className="font-grotesk font-bold text-4xl mb-4">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-slate-400 max-w-md mx-auto">
            Open to Full Stack & Frontend roles. Let's talk about how I can contribute to your team.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 max-w-3xl mx-auto">
          {contactLinks.map((c) => (
            <ContactCard key={c.label} {...c} />
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-slate-500 text-sm font-code">
            📍 Nagpur, India &nbsp;·&nbsp; Targeting Pune & Remote Roles
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
