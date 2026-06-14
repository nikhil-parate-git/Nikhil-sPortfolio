const BackgroundOrbs = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
    <div className="orb w-96 h-96 bg-blue-600 top-[-10%] right-[-5%] animate-float" style={{ animationDelay: '0s' }} />
    <div className="orb w-80 h-80 bg-cyan-500 bottom-[20%] left-[-8%] animate-float-slow" style={{ animationDelay: '2s' }} />
    <div className="orb w-64 h-64 bg-purple-600 top-[40%] right-[10%] animate-float" style={{ animationDelay: '4s' }} />
    <div className="orb w-48 h-48 bg-blue-400 bottom-[5%] right-[30%] animate-pulse" style={{ animationDelay: '1s' }} />
  </div>
);

export default BackgroundOrbs;
