export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-slate-950 to-red-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-400 rounded-full blur-3xl pointer-events-none" />
      </div>

      <div className="container mx-auto px-4 py-12 md:py-16 relative z-10">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-semibold mb-4 bg-gradient-to-r from-red-400 to-red-300 bg-clip-text text-transparent">
              DeSci Tallinn
            </h3>
            <p className="text-sm opacity-75">Building the future of decentralized science</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm text-red-400">Program</h4>
            <ul className="space-y-2 text-sm opacity-75">
              <li>
                <a href="#" className="hover:text-red-400 hover:opacity-100 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-400 hover:opacity-100 transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-400 hover:opacity-100 transition-colors">
                  Schedule
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm text-red-400">Tickets</h4>
            <ul className="space-y-2 text-sm opacity-75">
              <li>
                <a href="#" className="hover:text-red-400 hover:opacity-100 transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-400 hover:opacity-100 transition-colors">
                  Apply
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-400 hover:opacity-100 transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm text-red-400">Company</h4>
            <ul className="space-y-2 text-sm opacity-75">
              <li>
                <a href="#" className="hover:text-red-400 hover:opacity-100 transition-colors">
                  FromScroobles Inc
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-400 hover:opacity-100 transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-400 hover:opacity-100 transition-colors">
                  Privacy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-red-900/30 pt-8 text-sm opacity-75 text-center">
          <p>© 2026 DeSci Tallinn. All rights reserved. Hosted by FromScroobles Inc</p>
        </div>
      </div>
    </footer>
  )
}
