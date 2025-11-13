'use client'

import Link from 'next/link'

export default function Culture() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-2xl bg-[#006a4e]/80 border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bengali font-bold hover:text-[#00d084] transition-colors">বিএসও</Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/about" className="hover:text-[#00d084] transition-colors">About</Link>
            <Link href="/events" className="hover:text-[#00d084] transition-colors">Events</Link>
            <Link href="/culture" className="hover:text-[#00d084] transition-colors font-semibold">Culture</Link>
            <Link href="/contact" className="hover:text-[#00d084] transition-colors">Contact</Link>
          </div>
          <Link href="/login" className="px-6 py-2 rounded-full bg-gradient-to-r from-[#006a4e] to-[#00d084] hover:shadow-[0_0_40px_rgba(0,106,78,0.4)] transition-all duration-300">
            Join Us
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-[#001a14] to-[#003d2e]">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-6">
            <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-[#00d084] via-[#ffd400] to-[#f42a41] bg-clip-text text-transparent">
              Bengali Culture
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Explore the rich heritage and traditions of Bangladesh
            </p>
          </div>
        </div>
      </section>

      {/* Culture Sections */}
      <section className="py-20 bg-gradient-to-b from-[#003d2e] to-[#001a14]">
        <div className="container mx-auto px-6 space-y-16">
          {/* Language */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-[#ffd400]">বাংলা Language</h2>
              <p className="text-lg text-white/70">
                Bengali is the official language of Bangladesh and the second-largest language by number of native speakers globally. It's a beautiful language with a rich literary tradition spanning centuries.
              </p>
              <div className="space-y-3">
                <p className="text-white/70">🎭 <strong>Literature:</strong> Home to poets like Tagore and Nazrul</p>
                <p className="text-white/70">📚 <strong>Heritage:</strong> Ancient texts and modern classics</p>
                <p className="text-white/70">🎵 <strong>Songs:</strong> Baul music and traditional folk songs</p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-[#006a4e]/20 to-[#ffd400]/10 border border-white/10 rounded-lg p-8 text-center">
              <p className="text-6xl font-bengali mb-4">বাংলা</p>
              <p className="text-white/70">Bengali written in Bangla script</p>
            </div>
          </div>

          {/* Food */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="bg-gradient-to-br from-[#f42a41]/20 to-[#006a4e]/10 border border-white/10 rounded-lg p-8 text-center order-2 md:order-1">
              <p className="text-6xl">🍛</p>
              <p className="text-white/70 mt-4">Traditional Bengali Cuisine</p>
            </div>
            <div className="space-y-6 order-1 md:order-2">
              <h2 className="text-4xl font-bold text-[#f42a41]">Cuisine & Food</h2>
              <p className="text-lg text-white/70">
                Bengali cuisine is renowned for its balance of flavors and use of fresh ingredients. From fish curry to rice dishes, our food culture is a celebration of tradition.
              </p>
              <div className="space-y-3">
                <p className="text-white/70">🐟 <strong>Hilsa Fish:</strong> The national fish, prized delicacy</p>
                <p className="text-white/70">🍲 <strong>Curries:</strong> Aromatic spices and traditional recipes</p>
                <p className="text-white/70">🍛 <strong>Rice:</strong> Staple food prepared in various ways</p>
                <p className="text-white/70">🥠 <strong>Sweets:</strong> Rasgulla, Sandesh, and Mishti Doi</p>
              </div>
            </div>
          </div>

          {/* Festivals */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-[#00d084]">Festivals & Celebrations</h2>
              <p className="text-lg text-white/70">
                Bangladesh celebrates vibrant festivals that mark the changing seasons and historical moments, bringing communities together in joy and remembrance.
              </p>
              <div className="space-y-3">
                <p className="text-white/70">🎉 <strong>Pohela Boishakh:</strong> Bengali New Year (April 14)</p>
                <p className="text-white/70">🇧🇩 <strong>Bijoy Dibas:</strong> Victory/Independence Day (Dec 16)</p>
                <p className="text-white/70">🕌 <strong>Eid-ul-Fitr & Eid-ul-Adha:</strong> Islamic festivals</p>
                <p className="text-white/70">🪔 <strong>Durga Puja:</strong> Hindu festival celebration</p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-[#00d084]/20 to-[#ffd400]/10 border border-white/10 rounded-lg p-8 text-center">
              <p className="text-6xl">🎊</p>
              <p className="text-white/70 mt-4">Vibrant Celebrations</p>
            </div>
          </div>

          {/* Art & Crafts */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="bg-gradient-to-br from-[#ffd400]/20 to-[#f42a41]/10 border border-white/10 rounded-lg p-8 text-center order-2 md:order-1">
              <p className="text-6xl">🎨</p>
              <p className="text-white/70 mt-4">Traditional Crafts</p>
            </div>
            <div className="space-y-6 order-1 md:order-2">
              <h2 className="text-4xl font-bold text-[#ffd400]">Art & Crafts</h2>
              <p className="text-lg text-white/70">
                Bengali art and crafts reflect centuries of tradition, featuring intricate patterns, vibrant colors, and skilled craftsmanship passed down through generations.
              </p>
              <div className="space-y-3">
                <p className="text-white/70">🧵 <strong>Nakshi Kantha:</strong> Embroidered quilts with traditional patterns</p>
                <p className="text-white/70">🎭 <strong>Rickshaw Art:</strong> Colorful decorative painting</p>
                <p className="text-white/70">🏺 <strong>Pottery:</strong> Handmade ceramics and earthenware</p>
                <p className="text-white/70">🎪 <strong>Alpona:</strong> Floor art with rice paste patterns</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-[#000000] border-t border-white/10">
        <div className="container mx-auto px-6 text-center">
          <p className="text-white/60">© 2024 BSO UTA. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
