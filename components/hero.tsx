export default function Hero() {
  return (
    <section className="relative border-b border-border overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-red-50/30 via-background to-background pointer-events-none" />

      {/* Decorative circles */}
      <div className="absolute top-10 right-10 w-64 h-64 bg-red-200/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-red-300/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 py-24 md:py-32 relative z-10">
        <div className="max-w-3xl">
          <div className="mb-6 inline-block">
            <span className="text-xs font-semibold text-red-600 tracking-widest bg-red-100/50 px-4 py-2 rounded-full border border-red-200/50">
              SPRING 2026
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance leading-tight">
            The definitive event for everything{" "}
            <span className="bg-gradient-to-r from-red-600 via-red-500 to-red-700 bg-clip-text text-transparent">
              DESCI
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl leading-relaxed">
            DeSci Tallinn is a two-week event featuring panel discussions, coworking spaces and resources to help you with your projects.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all duration-200">
              Apply Now
            </button>
            <button className="px-8 py-3 border-2 border-red-200 text-foreground rounded-full font-medium hover:bg-red-50/50 hover:border-red-300 transition-all duration-200">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};