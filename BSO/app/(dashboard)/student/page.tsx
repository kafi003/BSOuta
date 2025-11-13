'use client';

import { signOut, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function StudentDashboard() {
  const { data: session } = useSession();
  const router = useRouter();
  const [events, setEvents] = useState<any[]>([]);
  const [myRsvps, setMyRsvps] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (session?.user?.role !== 'STUDENT') {
      router.push('/');
    } else {
      loadEvents();
    }
  }, [session, router]);

  const loadEvents = async () => {
    try {
      const response = await fetch('/api/events/list');
      const data = await response.json();
      setEvents(data);
      setLoading(false);
    } catch (error) {
      console.error('Error:', error);
      setLoading(false);
    }
  };

  const handleRsvp = async (eventId: string) => {
    try {
      const response = await fetch(`/api/events/${eventId}/rsvp`, {
        method: 'POST'
      });
      if (response.ok) {
        setMyRsvps([...myRsvps, eventId]);
      }
    } catch (error) {
      console.error('RSVP Error:', error);
    }
  };

  const handleCancelRsvp = async (eventId: string) => {
    try {
      const response = await fetch(`/api/events/${eventId}/rsvp`, {
        method: 'DELETE'
      });
      if (response.ok) {
        setMyRsvps(myRsvps.filter(id => id !== eventId));
      }
    } catch (error) {
      console.error('Cancel Error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-[#006a4e]">Student Dashboard</h1>
            <p className="text-gray-600 mt-1">Welcome, {session?.user?.name}!</p>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: '/' })}
            className="px-6 py-2 bg-[#F42A41] text-white rounded-lg hover:bg-red-700 transition"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-lg p-6 border-l-4 border-[#006a4e]">
            <p className="text-gray-600 text-sm font-medium">Total Events</p>
            <p className="text-4xl font-bold text-[#006a4e] mt-2">{events.length}</p>
          </div>
          <div className="bg-white rounded-lg p-6 border-l-4 border-blue-500">
            <p className="text-gray-600 text-sm font-medium">My RSVPs</p>
            <p className="text-4xl font-bold text-blue-600 mt-2">{myRsvps.length}</p>
          </div>
          <div className="bg-white rounded-lg p-6 border-l-4 border-purple-500">
            <p className="text-gray-600 text-sm font-medium">Events This Month</p>
            <p className="text-4xl font-bold text-purple-600 mt-2">{events.length}</p>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">📅 Upcoming Events</h2>
          
          {loading ? (
            <div className="text-center py-12"><p className="text-gray-600">Loading events...</p></div>
          ) : events.length === 0 ? (
            <div className="bg-white rounded-lg p-12 text-center">
              <p className="text-gray-600 text-lg">No events available yet</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event) => (
                <div key={event.id} className="bg-white rounded-lg overflow-hidden hover:shadow-lg transition">
                  <div className="bg-gradient-to-r from-[#006a4e] to-[#004d38] p-6 text-white">
                    <h3 className="font-bold text-lg mb-2">{event.title}</h3>
                    <div className="flex items-center text-sm space-x-2">
                      <span>📍</span>
                      <span>{event.location}</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="mb-4 pb-4 border-b border-gray-200">
                      <p className="text-sm text-gray-600">
                        📅 {new Date(event.startDate).toLocaleDateString()}
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        ✅ {event._count?.registrations || 0} registered
                      </p>
                    </div>

                    {myRsvps.includes(event.id) ? (
                      <button
                        onClick={() => handleCancelRsvp(event.id)}
                        className="w-full py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition font-medium"
                      >
                        ✓ You&apos;re Going - Cancel
                      </button>
                    ) : (
                      <button
                        onClick={() => handleRsvp(event.id)}
                        className="w-full py-2 bg-[#006a4e] text-white rounded-lg hover:bg-[#004d38] transition font-medium"
                      >
                        RSVP Now
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
