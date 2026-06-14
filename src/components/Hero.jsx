import { useTypewriter } from "../hooks/useTypewriter";
import { typewriterWords, stats } from "../data";
import profileImg from "../assets/mypic.jpeg";

const Hero = () => {
  const typed = useTypewriter(typewriterWords);

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center pt-20 z-10"
    >
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center w-full">
        {/* Left — Text */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-blue-500/20">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs font-code text-slate-300">
              Open to Full Stack & Frontend Roles
            </span>
          </div>

          {/* Profile Image + Hello World — left side inline */}
          <div className="flex items-center gap-4">
            <div className="relative w-40 h-40 flex-shrink-0">
              <div
                className="absolute inset-0 rounded-full p-[2px]"
                style={{
                  background:
                    "linear-gradient(135deg, #3B82F6, #06B6D4, #A78BFA)",
                }}
              >
                <div className="w-full h-full rounded-full bg-[#0A0F1E]" />
              </div>
              <img
                src={profileImg}
                alt="Nikhil Parate"
                className="absolute inset-[2px] w-[calc(100%-4px)] h-[calc(100%-4px)] rounded-full object-cover object-top"
              />
            </div>
            <p className="section-label">Hello World 👋</p>
          </div>

          <div>
            <h1 className="font-grotesk font-bold leading-tight text-5xl md:text-6xl">
              I'm <span className="gradient-text">Nikhil</span>
              <br />
              Parate
            </h1>
            <div className="mt-3 h-10 flex items-center">
              <span className="text-xl md:text-2xl text-slate-300 font-grotesk typewriter-cursor pr-1">
                {typed}
              </span>
            </div>
          </div>

          <p className="text-slate-400 text-base leading-relaxed max-w-lg">
            MCA graduate with hands-on experience building and deploying live
            MERN Stack applications. I don't just build projects — I ship them
            to <span className="text-blue-400 font-semibold">real users</span>{" "}
            with real traffic.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="https://www.linkedin.com/in/nikhil-parate-27b27b300"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-blue-500 rounded-xl text-white font-semibold text-sm hover:bg-blue-600 transition-all hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/nikhil-parate-git"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 glass rounded-xl text-white font-semibold text-sm hover:border-blue-500/40 transition-all hover:-translate-y-0.5"
            >
              GitHub
            </a>
            <a
              href="mailto:nikhilparate019@gmail.com"
              className="px-6 py-3 glass rounded-xl text-white font-semibold text-sm hover:border-blue-500/40 transition-all hover:-translate-y-0.5"
            >
              Email Me
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-8 pt-4">
            {stats.map(({ num, label }) => (
              <div key={label}>
                <div className="font-grotesk font-bold text-2xl gradient-text">
                  {num}
                </div>
                <div className="text-xs text-slate-400 mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Code Card only */}
        <div className="relative">
          <div
            className="glass rounded-2xl p-6 gradient-border"
            style={{ boxShadow: "0 0 30px rgba(59,130,246,0.3)" }}
          >
            {/* Window Dots */}
            <div className="flex items-center gap-2 mb-5">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <span className="ml-2 text-xs font-code text-slate-500">
                nikhil.js
              </span>
            </div>
            {/* Code */}
            <pre className="font-code text-sm leading-7 text-slate-300 overflow-x-auto whitespace-pre-wrap">
              {`const nikhil = {
  role: `}
              <span className="text-green-400">"Full Stack Developer"</span>
              {`,
  education: `}
              <span className="text-green-400">"MCA · CGPA 8.70"</span>
              {`,
  internship: `}
              <span className="text-green-400">"Talentrise · 6 months"</span>
              {`,
  stack: [
    `}
              <span className="text-yellow-400">"React"</span>
              {`, `}
              <span className="text-yellow-400">"Node.js"</span>
              {`,
    `}
              <span className="text-yellow-400">"Express"</span>
              {`, `}
              <span className="text-yellow-400">"MongoDB"</span>
              {`
  ],
  liveApps: `}
              <span className="text-orange-400">5</span>
              {`,
  funFact: `}
              <span className="text-green-400">"I ship to real users 🚀"</span>
              {`
}`}
            </pre>
          </div>

          {/* Floating Badges */}
          <div
            className="absolute -top-4 -right-4 glass rounded-xl px-3 py-2 text-xs font-code text-green-400 border border-green-400/20 animate-float"
            style={{ animationDelay: "1s" }}
          >
            ✓ Deployed
          </div>
          <div
            className="absolute -bottom-4 -left-4 glass rounded-xl px-3 py-2 text-xs font-code text-blue-400 border border-blue-400/20 animate-float"
            style={{ animationDelay: "3s" }}
          >
            {"<"}React/{">"} Ready
          </div>
        </div>
      </div>

      {/* Scroll Cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-slate-500 font-code">scroll</span>
        <svg
          width="16"
          height="16"
          fill="none"
          stroke="#3B82F6"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
