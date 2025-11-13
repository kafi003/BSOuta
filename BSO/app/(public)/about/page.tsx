'use client'

import Link from 'next/link'

const leadership = [
  { name: 'Fahim Ahmed', role: 'President', year: 'Senior' },
  { name: 'Saira Khan', role: 'Vice President', year: 'Junior' },
  { name: 'Karim Hassan', role: 'Treasurer', year: 'Senior' },
  { name: 'Nadia Islam', role: 'Cultural Director', year: 'Sophomore' },
  { name: 'Arif Rahman', role: 'Events Coordinator', year: 'Junior' },
  { name: 'Zara Ahmed', role: 'Social Media Manager', year: 'Sophomore' },
]

export default function About() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-2xl bg-[#006a4e]/80 border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bengali font-bold hover:text-[#00d084] transition-colors">BSO</Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/about" className="hover:text-[#00d084] transition-colors font-semibold">About</Link>
            <Link href="/events" className="hover:text-[#00d084] transition-colors">Events</Link>
            <Link href="/culture" className="hover:text-[#00d084] transition-colors">Culture</Link>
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
              About BSO
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Bangladesh Student Organization at UT Arlington
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gradient-to-b from-[#003d2e] to-[#001a14]">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold text-[#00d084]">Our Mission</h2>
              <p className="text-lg text-white/70 leading-relaxed">
                To foster a vibrant community where Bangladeshi students at UTA can celebrate their cultural heritage, build meaningful connections, and contribute positively to campus and society.
              </p>
            </div>
            <div className="space-y-4">
              <h2 className="text-4xl font-bold text-[#f42a41]">Our Vision</h2>
              <p className="text-lg text-white/70 leading-relaxed">
                To be the premier student organization representing Bangladeshi culture and values, creating a bridge between tradition and modern student life while empowering members to achieve their academic and personal goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* History */}
      <section className="py-20 bg-gradient-to-b from-[#001a14] to-[#003d2e]">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12 text-[#ffd400]">Our History</h2>
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="border-l-4 border-[#f42a41] pl-6">
              <h3 className="text-2xl font-bold text-[#00d084]">Founded in 2012</h3>
              <p className="text-white/70 mt-2">BSO was established with a group of passionate students dedicated to preserving and celebrating Bangladeshi culture at UT Arlington.</p>
            </div>
            <div className="border-l-4 border-[#f42a41] pl-6">
              <h3 className="text-2xl font-bold text-[#00d084]">Growth & Expansion</h3>
              <p className="text-white/70 mt-2">Over the years, we've grown from a small group to 500+ active members, hosting 20+ annual events and building a strong community.</p>
            </div>
            <div className="border-l-4 border-[#f42a41] pl-6">
              <h3 className="text-2xl font-bold text-[#00d084]">Today & Beyond</h3>
              <p className="text-white/70 mt-2">With over 1,000 alumni members worldwide, BSO continues to be a pillar of cultural celebration and student support at UTA.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-gradient-to-b from-[#003d2e] to-[#001a14]">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12 text-[#ffd400]">Leadership Team 2024-2025</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {leadership.map((member, idx) => (
              <div key={idx} className="bg-gradient-to-br from-[#006a4e]/20 to-[#f42a41]/10 border border-white/10 rounded-lg p-6 hover:shadow-[0_0_40px_rgba(0,106,78,0.3)] transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-[#00d084] to-[#ffd400] rounded-full mb-4"></div>
                <h3 className="text-xl font-bold text-white">{member.name}</h3>
                <p className="text-[#00d084] font-semibold">{member.role}</p>
                <p className="text-white/60 text-sm">{member.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gradient-to-b from-[#001a14] to-[#003d2e]">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12 text-[#ffd400]">Our Core Values</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: 'Heritage', desc: 'Preserving and celebrating Bangladeshi traditions and culture' },
              { title: 'Community', desc: 'Building strong bonds among members and the wider UTA community' },
              { title: 'Excellence', desc: 'Striving for success in academics, leadership, and personal growth' },
              { title: 'Inclusivity', desc: 'Welcoming all students to participate and celebrate together' },
            ].map((value, idx) => (
              <div key={idx} className="bg-gradient-to-br from-[#f42a41]/20 to-[#006a4e]/10 border border-white/10 rounded-lg p-6">
                <h3 className="text-2xl font-bold text-[#f42a41] mb-2">{value.title}</h3>
                <p className="text-white/70">{value.desc}</p>
              </div>
            ))}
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
