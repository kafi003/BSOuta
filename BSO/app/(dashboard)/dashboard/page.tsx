'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function Dashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [activeTab, setActiveTab] = useState('profile')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (!userData) {
      router.push('/login')
    } else {
      setUser(JSON.parse(userData))
      setLoading(false)
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('user')
    router.push('/')
  }

  if (loading) {
    return <div className="min-h-screen bg-black flex items-center justify-center text-white">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-2xl bg-[#006a4e]/80 border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bengali font-bold hover:text-[#00d084] transition-colors">বিএসও</Link>
          <button
            onClick={handleLogout}
            className="px-6 py-2 rounded-full bg-[#f42a41] hover:bg-[#ff6b6b] transition-colors"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="pt-32 flex">
        {/* Sidebar */}
        <div className="w-64 bg-gradient-to-b from-[#006a4e]/20 to-[#f42a41]/10 border-r border-white/10 min-h-screen p-6 space-y-4">
          <h2 className="text-2xl font-bold mb-8 text-[#ffd400]">Dashboard</h2>
          
          {[
            { id: 'profile', label: 'My Profile', icon: '👤' },
            { id: 'events', label: 'My Events', icon: '🎉' },
            { id: 'resume', label: 'Resume Bank', icon: '📄' },
            { id: 'directory', label: 'Member Directory', icon: '👥' },
            { id: 'settings', label: 'Settings', icon: '⚙️' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                activeTab === item.id
                  ? 'bg-[#006a4e] text-[#ffd400]'
                  : 'text-white/70 hover:bg-white/10'
              }`}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </div>

        {/* Main Content */}
        <div className="flex-1 p-12">
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="space-y-8">
              <h1 className="text-4xl font-bold text-[#00d084]">My Profile</h1>
              
              <div className="bg-gradient-to-br from-[#006a4e]/20 to-[#f42a41]/10 border border-white/10 rounded-lg p-8">
                <div className="flex items-center gap-8 mb-8">
                  <div className="w-24 h-24 bg-gradient-to-br from-[#00d084] to-[#ffd400] rounded-full"></div>
                  <div>
                    <h2 className="text-3xl font-bold">{user?.firstName} {user?.lastName}</h2>
                    <p className="text-white/70">{user?.email}</p>
                    <p className="text-[#00d084] font-semibold mt-2">Student Member</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-white/60 text-sm">Member Since</p>
                    <p className="text-xl font-semibold text-[#ffd400]">November 2024</p>
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Events Attended</p>
                    <p className="text-xl font-semibold text-[#f42a41]">5</p>
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Membership Status</p>
                    <p className="text-xl font-semibold text-[#00d084]">Active</p>
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Role</p>
                    <p className="text-xl font-semibold text-[#ffd400]">Student</p>
                  </div>
                </div>

                <button className="mt-8 px-6 py-3 rounded-lg bg-gradient-to-r from-[#006a4e] to-[#00d084] hover:shadow-[0_0_40px_rgba(0,106,78,0.4)] transition-all font-semibold">
                  Edit Profile
                </button>
              </div>
            </div>
          )}

          {/* Events Tab */}
          {activeTab === 'events' && (
            <div className="space-y-8">
              <h1 className="text-4xl font-bold text-[#00d084]">My Events</h1>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { title: 'Pohela Boishakh', date: 'April 14, 2025', status: 'Going' },
                  { title: 'Bijoy Dibas', date: 'December 16, 2024', status: 'Interested' },
                ].map((event, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-[#006a4e]/20 to-[#f42a41]/10 border border-white/10 rounded-lg p-6">
                    <h3 className="text-xl font-bold text-white mb-2">{event.title}</h3>
                    <p className="text-white/70 mb-4">📅 {event.date}</p>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      event.status === 'Going' 
                        ? 'bg-[#00d084]/30 text-[#00d084]'
                        : 'bg-[#ffd400]/30 text-[#ffd400]'
                    }`}>
                      {event.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Resume Tab */}
          {activeTab === 'resume' && (
            <div className="space-y-8">
              <h1 className="text-4xl font-bold text-[#00d084]">Resume Bank</h1>
              
              <div className="bg-gradient-to-br from-[#006a4e]/20 to-[#f42a41]/10 border border-white/10 rounded-lg p-8 text-center">
                <p className="text-white/70 mb-6">Upload your resume to share with the BSO community</p>
                <button className="px-8 py-4 rounded-lg bg-gradient-to-r from-[#f42a41] to-[#ff6b6b] hover:shadow-[0_0_40px_rgba(244,42,65,0.4)] transition-all font-semibold">
                  📄 Upload Resume
                </button>
              </div>
            </div>
          )}

          {/* Directory Tab */}
          {activeTab === 'directory' && (
            <div className="space-y-8">
              <h1 className="text-4xl font-bold text-[#00d084]">Member Directory</h1>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { name: 'Fahim Ahmed', role: 'President', major: 'CS' },
                  { name: 'Saira Khan', role: 'VP', major: 'Engineering' },
                  { name: 'Karim Hassan', role: 'Treasurer', major: 'Business' },
                  { name: 'Nadia Islam', role: 'Cultural Dir', major: 'Biology' },
                ].map((member, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-[#006a4e]/20 to-[#f42a41]/10 border border-white/10 rounded-lg p-4">
                    <h3 className="font-bold text-white">{member.name}</h3>
                    <p className="text-[#00d084] text-sm">{member.role}</p>
                    <p className="text-white/60 text-sm">{member.major}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="space-y-8">
              <h1 className="text-4xl font-bold text-[#00d084]">Settings</h1>
              
              <div className="bg-gradient-to-br from-[#006a4e]/20 to-[#f42a41]/10 border border-white/10 rounded-lg p-8 space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-white mb-4">Privacy Settings</h3>
                  <label className="flex items-center gap-3 text-white/70 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4" />
                    Show my profile publicly
                  </label>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white mb-4">Notifications</h3>
                  <label className="flex items-center gap-3 text-white/70 cursor-pointer mb-2">
                    <input type="checkbox" defaultChecked className="w-4 h-4" />
                    Event notifications
                  </label>
                  <label className="flex items-center gap-3 text-white/70 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4" />
                    Email updates
                  </label>
                </div>

                <button className="px-6 py-3 rounded-lg bg-[#f42a41] hover:bg-[#ff6b6b] transition-colors font-semibold">
                  Change Password
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
