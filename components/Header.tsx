export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/5">
      <nav className="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 max-w-container-max mx-auto">
        <div className="flex items-center gap-2">
          <span className="font-display-md text-display-md font-bold text-on-surface">SioSolver</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a className="text-on-surface-variant hover:text-primary transition-colors duration-200 font-body-base" href="#">Features</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors duration-200 font-body-base" href="#">Pricing</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors duration-200 font-body-base" href="#">Docs</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors duration-200 font-body-base" href="#">Stats</a>
        </div>
        <div className="flex items-center gap-4">
          <button className="bg-primary px-6 py-2 rounded font-bold text-on-primary primary-glow transition-all active:scale-95 text-body-base">
            Open dashboard
          </button>
        </div>
      </nav>
    </header>
  );
}