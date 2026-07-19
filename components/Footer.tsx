export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-white/5 py-12">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter items-start">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-on-primary font-bold">S</div>
              <span className="font-headline-lg text-headline-lg font-black text-on-surface">SioSolver</span>
            </div>
            <p className="text-on-surface-variant max-w-sm font-body-sm leading-relaxed mb-8">
              The ultimate silent optimizer for your automation needs. High-precision hCaptcha solving at cloud scale.
            </p>
            <div className="flex gap-4">
              <a className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-on-surface-variant hover:border-white hover:text-white transition-all" href="#">
                <span className="material-symbols-outlined text-[20px]">diamond</span>
              </a>
              <a className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-on-surface-variant hover:border-white hover:text-white transition-all" href="#">
                <span className="material-symbols-outlined text-[20px]">alternate_email</span>
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-on-surface font-body-base mb-2">Product</h4>
              <a className="text-on-surface-variant hover:text-primary transition-colors font-body-sm" href="#">Status</a>
              <a className="text-on-surface-variant hover:text-primary transition-colors font-body-sm" href="#">API Docs</a>
              <a className="text-on-surface-variant hover:text-primary transition-colors font-body-sm" href="#">Support</a>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-on-surface font-body-base mb-2">Legal</h4>
              <a className="text-on-surface-variant hover:text-primary transition-colors font-body-sm" href="#">Terms of Service</a>
              <a className="text-on-surface-variant hover:text-primary transition-colors font-body-sm" href="#">Privacy Policy</a>
            </div>
            <div className="flex flex-col gap-4 col-span-2 sm:col-span-1">
              <h4 className="font-bold text-on-surface font-body-base mb-2">Cluster</h4>
              <p className="text-on-surface-variant font-body-sm">Currently <span className="text-primary">124 nodes</span> active across <span className="text-on-surface">12 regions</span>.</p>
            </div>
          </div>
        </div>
        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-on-surface-variant font-body-sm">© 2026 SioSolver. All rights reserved. Precise solving at scale.</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary pulse-dot"></div>
            <span className="text-on-surface-variant font-code-label uppercase">Network Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}