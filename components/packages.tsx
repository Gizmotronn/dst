export default function Packages() {
  const packages = [
    {
      name: "One Week Pass",
      price: "€ TBC",
      description: "Just want to participate in the hackathon?",
      includes: [
        "Access to all talks and tutorials in week 2",
        "Hotdesk access for week 2",
        "Networking events during week 2",
        "Hackathon entry ticket",
      ],
      highlighted: false,
      gradient: "from-red-100/40 to-background",
    },
    {
      name: "All Access",
      price: "€ TBC",
      description: "Full access to DeSci Tallinn",
      includes: [
        "Full hackathon participation",
        "Coworking space access for 2 weeks",
        "All talks and tutorials",
        "Dedicated one-on-one & group mentoring",
        "Investor meet & greets",
        "Ticket to kickoff event & closing ceremony",
        "Walking tours throughout Tallinn"
      ],
      highlighted: true,
      gradient: "from-red-200/50 to-red-50/30",
    },
    {
      name: "All Access + Accommodation",
      price: "€ TBC",
      description: "Everything included",
      includes: [
        "Everything in All Access, plus:",
        "Premium accommodation (14 nights)",
        "Dedicated desk for 2 weeks",
        "Drink cards while on-campus",
        "Access to our concierge for bookings & support",
        "Discounted flights with Star Alliance partners",
      ],
      highlighted: false,
      gradient: "from-red-100/30 to-background",
    },
  ]

  return (
    <section id="packages" className="border-b border-border relative py-24">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-red-50/10 to-background pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Ticket <span className="text-red-600">Packages</span>
          </h2>
          <p className="text-lg text-muted-foreground">Choose the package that works for you</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`rounded-lg border transition-all duration-300 p-8 relative overflow-hidden ${
                pkg.highlighted
                  ? "border-red-400/60 ring-2 ring-red-500/20 md:scale-105 shadow-lg"
                  : "border-border hover:border-red-300/40 hover:shadow-md"
              }`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${pkg.gradient} pointer-events-none`} />

              <div className="relative z-10">
                {pkg.highlighted && (
                  <div className="mb-4 inline-block px-3 py-1 bg-gradient-to-r from-red-600 to-red-700 text-white text-xs font-semibold rounded-full shadow-md">
                    Most Popular
                  </div>
                )}

                <h3 className="text-2xl font-bold mb-2 text-foreground">{pkg.name}</h3>
                <p className="text-muted-foreground text-sm mb-6">{pkg.description}</p>

                <div className="mb-8">
                  <span className="text-4xl font-bold bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent">
                    {pkg.price}
                  </span>
                  <span className="text-muted-foreground ml-1">/person</span>
                </div>

                {/* <button
                  className={`w-full py-3 rounded-full font-medium mb-8 transition-all duration-200 ${
                    pkg.highlighted
                      ? "bg-gradient-to-r from-red-600 to-red-700 text-white hover:shadow-lg hover:scale-105"
                      : "border border-red-200/40 hover:bg-red-50/50 hover:border-red-300/60"
                  }`}
                >
                  Select Package
                </button> */}

                <div className="space-y-4">
                  {pkg.includes.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="text-red-600 font-bold mt-1">✓</span>
                      <span className="text-sm text-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
