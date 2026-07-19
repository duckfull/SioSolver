export default function FinalCta() {
  return (
    <section className="py-32 relative">
      <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
        <div className="w-[800px] h-[400px] bg-white rounded-full blur-[160px]"></div>
      </div>
      <div className="max-w-4xl mx-auto px-margin-mobile md:px-margin-desktop text-center relative z-10">
        <h2 className="font-display-lg text-display-lg md:text-[64px] leading-tight mb-8 text-on-surface">Ready to scale your automation?</h2>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="bg-on-surface text-background px-12 py-5 rounded-full font-black text-headline-lg shadow-xl hover:scale-105 transition-transform">
            Get Started for Free
          </button>
          <a className="text-on-surface hover:text-white transition-colors flex items-center gap-2 font-bold underline underline-offset-8" href="#">
            Join our Discord Community
          </a>
        </div>
      </div>
    </section>
  );
}