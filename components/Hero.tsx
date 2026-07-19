export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
      <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-1/4 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="relative z-10 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center">
        <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-primary pulse-dot"></span>
          <span className="font-code-label text-primary uppercase tracking-widest">Live cluster · solving right now</span>
        </div>
        <h1 className="font-display-lg text-display-lg md:text-[84px] leading-tight mb-6 animate-fade-in">
          Solve hCaptcha at <span className="text-primary text-glow">scale</span>,<br className="hidden md:block" /> in seconds.
        </h1>
        <p className="max-w-2xl mx-auto text-on-surface-variant text-body-base md:text-[20px] leading-relaxed mb-12 animate-fade-in">
          A fast, reliable hCaptcha solving API backed by a multi-worker cluster. Pay only for successful solves — 1 credit = 1 solve. Top up with crypto, anytime.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in">
          <button className="w-full sm:w-auto bg-primary text-on-primary px-10 py-4 rounded font-bold text-[18px] primary-glow transition-all hover:-translate-y-1">
            Open Dashboard
          </button>
          <button className="w-full sm:w-auto border border-white/20 text-on-surface px-10 py-4 rounded font-bold text-[18px] hover:bg-white/5 transition-all">
            View Docs
          </button>
        </div>
      </div>
    </section>
  );
}