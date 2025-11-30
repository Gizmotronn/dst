import Header from "@/components/header"
import Hero from "@/components/hero"
import About from "@/components/about"
import Features from "@/components/features"
import Packages from "@/components/packages"
import Sponsorship from "@/components/sponsorship"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <About />
      <Features />
      <Packages />
      <Sponsorship />
      <Footer />
    </main>
  );
};