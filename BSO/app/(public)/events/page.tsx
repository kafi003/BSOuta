'use client'

import Link from 'next/link'

const events = [
  {
    title: 'Pohela Boishakh Celebration',
    date: 'April 14, 2025',
    time: '5:00 PM - 10:00 PM',
    location: 'UT Arlington Campus',
    description: 'Celebrate Bengali New Year with traditional food, music, and cultural performances',
    attendees: 200,
    category: 'Cultural',
  },
  {
    title: 'Bijoy Dibas - Victory Day',
    date: 'December 16, 2024',
    time: '6:00 PM - 9:00 PM',
    location: 'Student Center',
    description: 'Honor Bangladesh Independence and celebrate with our community',
    attendees: 150,
    category: 'National',
  },
  {
    title: 'Monthly General Meeting',
    date: 'First Friday of every month',
    time: '7:00 PM - 8:00 PM',
    location: 'Engineering Building',
    description: 'Join us for updates, discussions, and community building',
    attendees: 100,
    category: 'Meeting',
  },
  {
    title: 'Begali Film Night',
    date: 'November 20, 2024',
    time: '7:00 PM - 10:00 PM',
    location: 'Planetarium',
    description: 'Watch classic and modern Bengali films with friends',
    attendees: 75,
    category: 'Entertainment',
  },
  {
    title: 'Bengali Cooking Workshop',
    date: 'December 5, 2024',
    time: '4:00 PM - 6:00 PM',
    location: 'Student Union Kitchen',
    description: 'Learn to cook traditional Bengali dishes',
    attendees: 50,
    category: 'Workshop',
  },
  {
    title: 'UTA Campus Outreach',
    date: 'Every Saturday',
    time: '10:00 AM - 12:00 PM',
    location: 'Various Locations',
    description: 'Promote BSO and connect with other students',
    attendees: 30,
    category: 'Community',
  },
]

export default function Events() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-2xl bg-[#006a4e]/80 border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bengali font-bold hover:text-[#00d084] transition-colors">বিএসও</Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/about" className="hover:text-[#00d084] transition-colors">About</Link>
            <Link href="/events" className="hover:text-[#00d084] transition-colors font-semibold">Events</Link>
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
              Upcoming Events
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Join us for amazing cultural celebrations and community gatherings
            </p>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-20 bg-gradient-to-b from-[#003d2e] to-[#001a14]">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event, idx) => (
              <div key={idx} className="bg-gradient-to-br from-[#006a4e]/20 to-[#f42a41]/10 border border-white/10 rounded-lg overflow-hidden hover:shadow-[0_0_40px_rgba(0,106,78,0.3)] transition-all duration-300 hover:scale-105">
                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <h3 className="text-xl font-bold text-white flex-1">{event.title}</h3>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#f42a41]/30 text-[#ff8a9b]">
                      {event.category}
                    </span>
                  </div>
                  
                  <div className="space-y-2 text-white/70 text-sm">
                    <p>📅 <strong>{event.date}</strong></p>
                    <p>🕐 {event.time}</p>
                    <p>📍 {event.location}</p>
                    <p>👥 {event.attendees}+ attending</p>
                  </div>

                  <p className="text-white/80">{event.description}</p>

                  <button className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-[#f42a41] to-[#ff6b6b] hover:shadow-[0_0_20px_rgba(244,42,65,0.4)] transition-all duration-300 font-semibold">
                    RSVP Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Create Event (Admin) */}
      <section className="py-20 bg-gradient-to-b from-[#001a14] to-[#003d2e]">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Want to Create an Event?</h2>
          <p className="text-white/70 mb-8">Admin members can create and manage events</p>
          <Link href="/dashboard/events/create" className="px-8 py-4 rounded-full bg-gradient-to-r from-[#006a4e] to-[#00d084] hover:shadow-[0_0_40px_rgba(0,106,78,0.4)] transition-all duration-300 font-semibold inline-block">
            Create Event
          </Link>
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
