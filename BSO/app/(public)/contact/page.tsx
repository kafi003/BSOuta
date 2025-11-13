'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-2xl bg-[#006a4e]/80 border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bengali font-bold hover:text-[#00d084] transition-colors">বিএসও</Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/about" className="hover:text-[#00d084] transition-colors">About</Link>
            <Link href="/events" className="hover:text-[#00d084] transition-colors">Events</Link>
            <Link href="/culture" className="hover:text-[#00d084] transition-colors">Culture</Link>
            <Link href="/contact" className="hover:text-[#00d084] transition-colors font-semibold">Contact</Link>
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
              Get In Touch
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Have questions? We'd love to hear from you. Get in touch with the BSO team!
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 bg-gradient-to-b from-[#003d2e] to-[#001a14]">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-[#ffd400] mb-8">Contact Information</h2>
              </div>

              <div className="space-y-6">
                <div className="bg-gradient-to-br from-[#006a4e]/20 to-[#f42a41]/10 border border-white/10 rounded-lg p-6">
                  <h3 className="text-lg font-bold text-[#00d084] mb-2">📧 Email</h3>
                  <p className="text-white/70">bso@uta.edu</p>
                  <p className="text-white/70">contact@bsouta.org</p>
                </div>

                <div className="bg-gradient-to-br from-[#006a4e]/20 to-[#f42a41]/10 border border-white/10 rounded-lg p-6">
                  <h3 className="text-lg font-bold text-[#f42a41] mb-2">📍 Location</h3>
                  <p className="text-white/70">UT Arlington Student Center</p>
                  <p className="text-white/70">Arlington, TX 76019</p>
                </div>

                <div className="bg-gradient-to-br from-[#006a4e]/20 to-[#f42a41]/10 border border-white/10 rounded-lg p-6">
                  <h3 className="text-lg font-bold text-[#ffd400] mb-2">🤝 Social Media</h3>
                  <div className="flex gap-4">
                    <a href="#" className="text-[#00d084] hover:text-[#ffd400] transition-colors">Facebook</a>
                    <a href="#" className="text-[#00d084] hover:text-[#ffd400] transition-colors">Instagram</a>
                    <a href="#" className="text-[#00d084] hover:text-[#ffd400] transition-colors">Discord</a>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-[#006a4e]/20 to-[#f42a41]/10 border border-white/10 rounded-lg p-6">
                  <h3 className="text-lg font-bold text-[#00d084] mb-2">🕐 Office Hours</h3>
                  <p className="text-white/70">Monday - Friday: 1:00 PM - 5:00 PM</p>
                  <p className="text-white/70">Location: Student Center 247</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-6 bg-gradient-to-br from-[#006a4e]/20 to-[#f42a41]/10 border border-white/10 rounded-lg p-8">
                {submitted && (
                  <div className="bg-[#00d084]/30 border border-[#00d084] rounded-lg p-4 text-[#00d084]">
                    ✓ Thank you! Your message has been sent. We'll get back to you soon!
                  </div>
                )}

                <div className="space-y-2">
                  <label className="text-white/80 text-sm font-semibold">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-[#00d084] transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-white/80 text-sm font-semibold">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-[#00d084] transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-white/80 text-sm font-semibold">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="What is this about?"
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-[#00d084] transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-white/80 text-sm font-semibold">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Your message..."
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-[#00d084] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-[#f42a41] to-[#ff6b6b] hover:shadow-[0_0_40px_rgba(244,42,65,0.4)] transition-all duration-300 font-semibold"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gradient-to-b from-[#001a14] to-[#003d2e]">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-[#ffd400] mb-12">Frequently Asked Questions</h2>
          
          <div className="space-y-4 max-w-3xl mx-auto">
            {[
              { q: 'How do I join BSO?', a: 'Visit our Join Us page or attend any of our events. Membership is open to all UTA students!' },
              { q: 'Do I need to be Bengali?', a: 'No! We welcome all students interested in learning about and celebrating Bengali culture.' },
              { q: 'When are meetings held?', a: 'We have monthly general meetings on the first Friday of every month at 7:00 PM.' },
              { q: 'How can I volunteer?', a: 'Contact us at bso@uta.edu or visit during office hours to learn about volunteer opportunities.' },
            ].map((faq, idx) => (
              <div key={idx} className="bg-gradient-to-br from-[#006a4e]/20 to-[#f42a41]/10 border border-white/10 rounded-lg p-6">
                <h3 className="font-bold text-white text-lg mb-2">{faq.q}</h3>
                <p className="text-white/70">{faq.a}</p>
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
