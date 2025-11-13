import BangladeshFlag from '@/components/BangladeshFlag'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-2xl bg-[#006a4e]/80 border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bengali font-bold">বিএসও</div>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/about" className="hover:text-[#00d084] transition-colors">About</Link>
            <Link href="/events" className="hover:text-[#00d084] transition-colors">Events</Link>
            <Link href="/culture" className="hover:text-[#00d084] transition-colors">Culture</Link>
            <Link href="/contact" className="hover:text-[#00d084] transition-colors">Contact</Link>
          </div>
          <Link href="/login" className="px-6 py-2 rounded-full bg-gradient-to-r from-[#006a4e] to-[#00d084] hover:shadow-[0_0_40px_rgba(0,106,78,0.4)] transition-all duration-300">Join Us</Link>
        </div>
      </nav>

      <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#001a14] to-[#003d2e] pt-20">
        <div className="container mx-auto px-6 text-center">
          <div className="mb-12 max-w-4xl mx-auto">
            <BangladeshFlag />
          </div>
          <div className="space-y-6">
            <h1 className="text-5xl md:text-7xl font-bengali font-bold bg-gradient-to-r from-[#00d084] via-[#ffd400] to-[#f42a41] bg-clip-text text-transparent">বাংলাদেশের সংস্কৃতি</h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">Bangladesh Student Organization at UT Arlington</p>
            <div className="flex items-center justify-center gap-6 pt-6 flex-wrap">
              <Link href="/events" className="px-8 py-3 rounded-full bg-gradient-to-r from-[#f42a41] to-[#ff6b6b] text-white font-semibold hover:scale-105 transition-all">Explore Events</Link>
              <Link href="/register" className="px-8 py-3 rounded-full border-2 border-[#00d084] text-[#00d084] font-semibold hover:scale-105 transition-all">Become Member</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#2a0d0d] to-[#1a0808]">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <div className="text-8xl">🎉</div>
            <h3 className="text-6xl font-bengali font-light bg-gradient-to-r from-[#ff6b6b] via-[#ffd400] to-[#ff6b6b] bg-clip-text text-transparent">পহেলা বৈশাখ</h3>
            <p className="text-xl text-white/70">Celebrate Bengali New Year with traditional music, dance, and cuisine.</p>
            <Link href="/culture" className="inline-block px-8 py-4 rounded-full bg-gradient-to-r from-[#f42a41] to-[#ff6b6b] hover:shadow-[0_0_40px_rgba(244,42,65,0.5)]">Learn More</Link>
          </div>
          <div className="aspect-square rounded-[3rem] bg-gradient-to-br from-[#f42a41]/20 to-[#ff6b6b]/10 border border-white/10"></div>
        </div>
      </section>

      <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#001a14] to-[#003d2e]">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="aspect-square rounded-[3rem] bg-gradient-to-br from-[#006a4e]/20 to-[#00d084]/10 border border-white/10 order-2 md:order-1"></div>
          <div className="space-y-6 order-1 md:order-2">
            <div className="text-8xl">🇧��</div>
            <h3 className="text-6xl font-bengali font-light bg-gradient-to-r from-[#00d084] via-[#ffd400] to-[#00d084] bg-clip-text text-transparent">বিজয় দিবস</h3>
            <p className="text-xl text-white/70">Honor the brave martyrs and celebrate Bangladesh independence.</p>
            <Link href="/about" className="inline-block px-8 py-4 rounded-full bg-gradient-to-r from-[#006a4e] to-[#00d084]">Our Heritage</Link>
          </div>
        </div>
      </section>

      <section className="py-32 bg-gradient-to-b from-[#2a0d0d] to-[#000000]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            <div className="text-center space-y-4">
              <div className="text-7xl font-light bg-gradient-to-b from-[#00d084] to-[#ffd400] bg-clip-text text-transparent">500+</div>
              <div className="text-lg text-white/60">Active Members</div>
            </div>
            <div className="text-center space-y-4">
              <div className="text-7xl font-light bg-gradient-to-b from-[#ff6b6b] to-[#ffd400] bg-clip-text text-transparent">20+</div>
              <div className="text-lg text-white/60">Annual Events</div>
            </div>
            <div className="text-center space-y-4">
              <div className="text-7xl font-light bg-gradient-to-b from-[#00d084] to-[#ffd400] bg-clip-text text-transparent">10+</div>
              <div className="text-lg text-white/60">Years Strong</div>
            </div>
            <div className="text-center space-y-4">
              <div className="text-7xl font-light bg-gradient-to-b from-[#ff6b6b] to-[#ffd400] bg-clip-text text-transparent">1K+</div>
              <div className="text-lg text-white/60">Alumni Network</div>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-16 bg-[#000000] border-t border-white/10">
        <div className="container mx-auto px-6 text-center">
          <div className="text-2xl font-bengali font-bold mb-4">বিএসও</div>
          <p className="text-white/60 text-sm">© 2024 BSO UTA. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
