export default function Pricing() {
  return (
    <section className="py-24 bg-surface-container-lowest">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="font-display-md text-display-md mb-2 text-on-surface">Flexible Credits</h2>
            <p className="text-on-surface-variant">Top up with crypto, anytime. No subscriptions required.</p>
          </div>
          <div className="flex items-center gap-4 bg-background p-1.5 rounded-lg border border-white/5">
            <div className="px-4 py-2 bg-white/10 text-on-surface rounded font-bold text-body-sm">USDT</div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          <div className="glass-card p-10 rounded-2xl flex flex-col h-full">
            <div className="mb-8">
              <span className="font-code-label text-on-surface-variant opacity-60 uppercase tracking-widest mb-2 block">Entry Level</span>
              <h3 className="text-headline-lg font-headline-lg text-on-surface">Starter Pack</h3>
            </div>
            <div className="mb-8">
              <span className="text-[48px] font-display-lg text-on-surface">1,000</span>
              <span className="text-on-surface-variant">credits</span>
            </div>
            <div className="flex-grow">
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3 text-on-surface-variant font-body-base">
                  <span className="material-symbols-outlined text-on-surface-variant text-sm">check_circle</span>
                  Standard Priority
                </li>
                <li className="flex items-center gap-3 text-on-surface-variant font-body-base">
                  <span className="material-symbols-outlined text-on-surface-variant text-sm">check_circle</span>
                  Web UI Dashboard
                </li>
                <li className="flex items-center gap-3 text-on-surface-variant font-body-base">
                  <span className="material-symbols-outlined text-on-surface-variant text-sm">check_circle</span>
                  Discord Support
                </li>
              </ul>
            </div>
            <div className="text-[24px] font-display-md text-on-surface mb-6">$10.00</div>
            <button className="w-full py-4 border border-white/10 rounded font-bold hover:bg-white/5 transition-colors text-on-surface">Purchase Now</button>
          </div>
          <div className="glass-card p-10 rounded-2xl flex flex-col h-full relative border-white/20 ring-1 ring-white/10 shadow-[0_0_40px_rgba(255,255,255,0.02)]">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-on-surface text-background font-bold text-code-label px-6 py-1 rounded-full uppercase">Most Popular</div>
            <div className="mb-8">
              <span className="font-code-label text-on-surface uppercase tracking-widest mb-2 block">High Performance</span>
              <h3 className="text-headline-lg font-headline-lg text-on-surface">Professional</h3>
            </div>
            <div className="mb-8">
              <span className="text-[48px] font-display-lg text-on-surface">15,000</span>
              <span className="text-on-surface-variant">credits</span>
            </div>
            <div className="flex-grow">
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3 text-on-surface-variant font-body-base">
                  <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                  High Priority Node Access
                </li>
                <li className="flex items-center gap-3 text-on-surface-variant font-body-base">
                  <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                  API Endpoint Customization
                </li>
                <li className="flex items-center gap-3 text-on-surface-variant font-body-base">
                  <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                  Email & Discord Support
                </li>
                <li className="flex items-center gap-3 text-on-surface-variant font-body-base font-bold">
                  <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                  15% Volume Discount
                </li>
              </ul>
            </div>
            <div className="text-[24px] font-display-md text-primary mb-6">$125.00</div>
            <button className="w-full py-4 bg-primary text-on-primary rounded font-bold primary-glow transition-transform hover:scale-[1.02]">Choose Pro</button>
          </div>
          <div className="glass-card p-10 rounded-2xl flex flex-col h-full">
            <div className="mb-8">
              <span className="font-code-label text-on-surface-variant opacity-60 uppercase tracking-widest mb-2 block">Infinite Scaling</span>
              <h3 className="text-headline-lg font-headline-lg text-on-surface">Enterprise</h3>
            </div>
            <div className="mb-8">
              <span className="text-[48px] font-display-lg text-on-surface">100k+</span>
              <span className="text-on-surface-variant">credits</span>
            </div>
            <div className="flex-grow">
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3 text-on-surface-variant font-body-base">
                  <span className="material-symbols-outlined text-on-surface-variant text-sm">check_circle</span>
                  Dedicated Solve Clusters
                </li>
                <li className="flex items-center gap-3 text-on-surface-variant font-body-base">
                  <span className="material-symbols-outlined text-on-surface-variant text-sm">check_circle</span>
                  White-label Integration
                </li>
                <li className="flex items-center gap-3 text-on-surface-variant font-body-base">
                  <span className="material-symbols-outlined text-on-surface-variant text-sm">check_circle</span>
                  Personal Account Manager
                </li>
                <li className="flex items-center gap-3 text-on-surface-variant font-body-base">
                  <span className="material-symbols-outlined text-on-surface-variant text-sm">check_circle</span>
                  Custom SLA Agreement
                </li>
              </ul>
            </div>
            <div className="text-[24px] font-display-md text-on-surface mb-6">Custom Quote</div>
            <button className="w-full py-4 border border-white/10 rounded font-bold hover:bg-white/5 transition-colors text-on-surface">Contact Sales</button>
          </div>
        </div>
      </div>
    </section>
  );
}