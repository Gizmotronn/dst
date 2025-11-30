export default function About() {
  return (
    <section id="about" className="border-b border-border relative">
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-red-600 via-red-500 to-red-700" />

      <div className="container mx-auto px-4 py-24">
        <div className="max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            What is <span className="text-red-600">DeSci Tallinn</span>?
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                DeSci Tallinn is an intensive two-week program designed to accelerate decentralized science initiatives. Whether you're looking for funding, support to learn new skills or just want to see what DeSci is all about - there will be something for you
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Hosted by FromScroobles and DeSci World, we've chosen Tallinn because of its amazing tech and startup culture. You can build anything you want here, and have immediate access to the rest of the EU.
              </p>
            </div>

            <div className="space-y-6">
              <div className="p-6 bg-gradient-to-br from-red-50/40 to-background rounded-lg border border-red-200/40 shadow-sm hover:shadow-md hover:border-red-300/60 transition-all">
                <h3 className="font-semibold mb-2 text-red-700">📍 Location</h3>
                <p className="text-sm text-muted-foreground">Tallinn, Estonia</p>
              </div>
              <div className="p-6 bg-gradient-to-br from-red-50/30 to-background rounded-lg border border-red-200/30 shadow-sm hover:shadow-md hover:border-red-300/60 transition-all">
                <h3 className="font-semibold mb-2 text-red-700">⏰ Duration</h3>
                <p className="text-sm text-muted-foreground">2 weeks in Spring 2026 | Dates to be confirmed in January</p>
              </div>
              <div className="p-6 bg-gradient-to-br from-red-50/50 to-background rounded-lg border border-red-200/50 shadow-sm hover:shadow-md hover:border-red-300/60 transition-all">
                <h3 className="font-semibold mb-2 text-red-700">🏢 Host</h3>
                <p className="text-sm text-muted-foreground">FromScroobles | DeSci World</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};