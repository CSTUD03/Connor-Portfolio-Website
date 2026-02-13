import Navigation from '@/components/Navigation'
import Background from '@/components/Background'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Experience from '@/components/Experience'
import Skills from '@/components/Skills'
import Beyond from '@/components/Beyond'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Background />
      <Navigation />
      <main className="pt-16">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Beyond />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
