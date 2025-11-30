export default function Features() {
  const features = [
    {
      title: "Incubation",
      description: "We guide you from your idea, to your first line of code, all the way to your first users and beyond",
      icon: "🚀",
      color: "from-red-600 to-red-700",
    },
    {
      title: "Hackathon",
      description: "Compete and help expand the ecosystem in Eastern Europe",
      icon: "⚡",
      color: "from-red-500 to-red-600",
    },
    {
      title: "Mentoring",
      description: "Learn from experienced founders, researchers, and industry veterans.",
      icon: "👥",
      color: "from-red-700 to-red-800",
    },
    {
      title: "Coworking",
      description: "Access premium coworking space in the heart of Tallinn for two weeks.",
      icon: "🏢",
      color: "from-red-600 to-red-700",
    },
    {
      title: "Industry Talks",
      description: "Gain insights from keynote speakers and panel discussions on trending topics.",
      icon: "🎤",
      color: "from-red-500 to-red-600",
    },
    {
      title: "Tutorials",
      description: "Master essential skills through hands-on workshops and technical training.",
      icon: "📚",
      color: "from-red-700 to-red-800",
    },
  ]

  return (
    <section id="features" className="border-b border-border relative py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-red-50/20 to-background pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Program <span className="text-red-600">Components</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-8 border border-border rounded-lg hover:border-red-400/50 transition-all duration-300 group hover:shadow-lg hover:-translate-y-1"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-t-lg" />

              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-red-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
