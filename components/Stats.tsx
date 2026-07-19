export default function Stats() {
  return (
    <section className="py-24 bg-background relative z-10">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
          <div className="glass-card p-8 rounded-xl group animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <span className="font-code-label text-on-surface-variant uppercase tracking-tighter">Total Solves</span>
              <span className="material-symbols-outlined text-on-surface opacity-30 group-hover:opacity-100 transition-opacity">database</span>
            </div>
            <div className="text-[42px] font-display-lg text-on-surface">49,936</div>
            <div className="mt-4 h-1 w-full bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-white/40 w-3/4"></div>
            </div>
          </div>
          <div className="glass-card p-8 rounded-xl group border-l-2 border-l-primary/30 animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <span className="font-code-label text-on-surface-variant uppercase tracking-tighter">Success Rate</span>
              <span className="material-symbols-outlined text-primary opacity-50 group-hover:opacity-100 transition-opacity">verified</span>
            </div>
            <div className="text-[42px] font-display-lg text-primary">91.9%</div>
            <div className="flex items-center gap-2 mt-4 text-on-surface-variant text-body-sm">
              <span className="material-symbols-outlined text-sm">trending_up</span>
              <span>+2.4% vs last week</span>
            </div>
          </div>
          <div className="glass-card p-8 rounded-xl group animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <span className="font-code-label text-on-surface-variant uppercase tracking-tighter">Average Time</span>
              <span className="material-symbols-outlined text-on-surface opacity-30 group-hover:opacity-100 transition-opacity">timer</span>
            </div>
            <div className="text-[42px] font-display-lg text-on-surface">7.58s</div>
            <div className="mt-4 flex gap-1 items-end h-8">
              <div className="w-full bg-white/10 h-4 rounded-t-sm"></div>
              <div className="w-full bg-white/20 h-6 rounded-t-sm"></div>
              <div className="w-full bg-white/10 h-3 rounded-t-sm"></div>
              <div className="w-full bg-white/30 h-8 rounded-t-sm"></div>
              <div className="w-full bg-white/15 h-5 rounded-t-sm"></div>
            </div>
          </div>
          <div className="glass-card p-8 rounded-xl group border-l-2 border-l-white/10 animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <span className="font-code-label text-on-surface-variant uppercase tracking-tighter">Nodes Online</span>
              <span className="material-symbols-outlined text-on-surface opacity-30 group-hover:opacity-100 transition-opacity">router</span>
            </div>
            <div className="text-[42px] font-display-lg text-on-surface">124</div>
            <div className="flex items-center gap-2 mt-4 text-on-surface-variant text-body-sm">
              <span className="material-symbols-outlined text-sm">hub</span>
              <span>Global distribute active</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}