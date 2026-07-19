export default function Features() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="mb-16 text-center">
          <h2 className="font-display-md text-display-md mb-4 text-on-surface">Architected for Speed</h2>
          <p className="text-on-surface-variant max-w-xl mx-auto">Our infrastructure is built with high availability and developer experience as core priorities.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          <div className="p-10 rounded-2xl bg-surface-container-low border border-white/5 hover:border-white/20 transition-all group">
            <div className="w-14 h-14 rounded-lg bg-white/5 flex items-center justify-center mb-8 group-hover:bg-white/10 transition-all">
              <span className="material-symbols-outlined text-on-surface text-[32px]">cloud_sync</span>
            </div>
            <h3 className="font-headline-lg text-headline-lg mb-4 text-on-surface">Cluster Network</h3>
            <p className="text-on-surface-variant font-body-base leading-relaxed">
              Parallel execution across hundreds of geo-distributed worker nodes ensuring zero bottlenecks and instantaneous solving.
            </p>
          </div>
          <div className="p-10 rounded-2xl bg-surface-container-low border border-white/5 hover:border-white/20 transition-all group">
            <div className="w-14 h-14 rounded-lg bg-white/5 flex items-center justify-center mb-8 group-hover:bg-white/10 transition-all">
              <span className="material-symbols-outlined text-on-surface text-[32px]">security</span>
            </div>
            <h3 className="font-headline-lg text-headline-lg mb-4 text-on-surface">High Availability</h3>
            <p className="text-on-surface-variant font-body-base leading-relaxed">
              99.99% uptime SLA with automatic failover and redundancy protocols designed for mission-critical enterprise applications.
            </p>
          </div>
          <div className="p-10 rounded-2xl bg-surface-container-low border border-white/5 hover:border-white/20 transition-all group">
            <div className="w-14 h-14 rounded-lg bg-white/5 flex items-center justify-center mb-8 group-hover:bg-white/10 transition-all">
              <span className="material-symbols-outlined text-on-surface text-[32px]">integration_instructions</span>
            </div>
            <h3 className="font-headline-lg text-headline-lg mb-4 text-on-surface">Simple API Integration</h3>
            <p className="text-on-surface-variant font-body-base leading-relaxed">
              A RESTful API that fits into your existing stack with three lines of code. Support for all major languages and frameworks.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}