export default function Sponsorship() {
  return (
    <section id="sponsors" className="border-b border-border relative py-24">
      <div className="absolute inset-0 bg-gradient-to-r from-red-50/30 via-background to-red-50/20 pointer-events-none" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-red-300/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="bg-gradient-to-br from-red-600/10 via-background to-red-700/5 rounded-lg border border-red-200/30 p-12 md:p-16 shadow-lg">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Become a <span className="text-red-600">Sponsor</span>
            </h2>

            <p className="text-lg text-muted-foreground mb-8">
              Join us in supporting the next generation of decentralized science builders. DeSci Tallinn offers unique
              sponsorship opportunities to reach founders, developers, and researchers.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="p-6 bg-white/50 dark:bg-slate-900/50 rounded-lg border border-red-200/30 backdrop-blur-sm">
                <h3 className="font-semibold mb-2 text-red-700">Why Sponsor?</h3>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-red-600 font-bold">→</span> Direct access to top talent
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-600 font-bold">→</span> Brand visibility
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-600 font-bold">→</span> Networking with founders
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-600 font-bold">→</span> Speaking opportunities
                  </li>
                </ul>
              </div>
              <div className="p-6 bg-white/50 dark:bg-slate-900/50 rounded-lg border border-red-200/30 backdrop-blur-sm">
                <h3 className="font-semibold mb-2 text-red-700">Sponsorship Tiers</h3>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-red-600 font-bold">●</span> Platinum: Custom packages
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-600 font-bold">●</span> Gold: Premium placement
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-600 font-bold">●</span> Silver: Standard features
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-600 font-bold">●</span> Bronze: Emerging partners
                  </li>
                </ul>
              </div>
            </div>

            <button className="px-8 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all duration-200">
              Get Sponsorship Info
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
