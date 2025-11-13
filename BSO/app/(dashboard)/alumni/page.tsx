'use client';

import { signOut, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function AlumniDashboard() {
  const { data: session } = useSession();
  const router = useRouter();
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    salary: '',
    description: ''
  });

  useEffect(() => {
    if (session?.user?.role !== 'ALUMNI') {
      router.push('/');
    } else {
      loadJobs();
    }
  }, [session, router]);

  const loadJobs = async () => {
    try {
      const response = await fetch('/api/jobs/list');
      const data = await response.json();
      setJobs(data);
      setLoading(false);
    } catch (error) {
      console.error('Error:', error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/jobs/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        setFormData({ title: '', company: '', location: '', salary: '', description: '' });
        setShowForm(false);
        loadJobs();
      }
    } catch (error) {
      console.error('Submit Error:', error);
    }
  };

  const handleDelete = async (jobId: string) => {
    if (confirm('Are you sure you want to delete this job posting?')) {
      try {
        const response = await fetch(`/api/jobs/${jobId}/delete`, {
          method: 'DELETE'
        });
        if (response.ok) {
          setJobs(jobs.filter(job => job.id !== jobId));
        }
      } catch (error) {
        console.error('Delete Error:', error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-yellow-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-[#ffd400]">Alumni Dashboard</h1>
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
          <div className="bg-white rounded-lg p-6 border-l-4 border-[#ffd400]">
            <p className="text-gray-600 text-sm font-medium">Active Postings</p>
            <p className="text-4xl font-bold text-[#ffd400] mt-2">{jobs.length}</p>
          </div>
          <div className="bg-white rounded-lg p-6 border-l-4 border-blue-500">
            <p className="text-gray-600 text-sm font-medium">Your Jobs</p>
            <p className="text-4xl font-bold text-blue-600 mt-2">
              {jobs.filter(j => j.posterId === session?.user?.id).length}
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 border-l-4 border-purple-500">
            <p className="text-gray-600 text-sm font-medium">Avg. Salary</p>
            <p className="text-4xl font-bold text-purple-600 mt-2">$75K</p>
          </div>
        </div>

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">💼 Job Opportunities</h2>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-6 py-2 bg-[#ffd400] text-gray-900 rounded-lg hover:bg-yellow-500 transition font-medium"
          >
            {showForm ? '✕ Cancel' : '+ Post Job'}
          </button>
        </div>

        {showForm && (
          <div className="bg-white rounded-lg p-6 mb-8 border-2 border-[#ffd400]">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Post a New Job</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Job Title"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ffd400]"
              />
              <input
                type="text"
                placeholder="Company"
                required
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ffd400]"
              />
              <input
                type="text"
                placeholder="Location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ffd400]"
              />
              <input
                type="text"
                placeholder="Salary Range (e.g., $80K-$100K)"
                value={formData.salary}
                onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ffd400]"
              />
              <textarea
                placeholder="Job Description"
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ffd400]"
              />
              <button
                type="submit"
                className="w-full py-2 bg-[#ffd400] text-gray-900 rounded-lg hover:bg-yellow-500 transition font-bold"
              >
                Post Job
              </button>
            </form>
          </div>
        )}

        {loading ? (
          <div className="text-center py-12"><p className="text-gray-600">Loading jobs...</p></div>
        ) : jobs.length === 0 ? (
          <div className="bg-white rounded-lg p-12 text-center">
            <p className="text-gray-600 text-lg">No jobs posted yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {jobs.map((job) => (
              <div key={job.id} className="bg-white rounded-lg overflow-hidden hover:shadow-lg transition">
                <div className="bg-gradient-to-r from-[#ffd400] to-yellow-400 p-6 text-gray-900">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-2xl mb-2">{job.title}</h3>
                      <p className="text-lg font-semibold">{job.company}</p>
                    </div>
                    {job.posterId === session?.user?.id && (
                      <button
                        onClick={() => handleDelete(job.id)}
                        className="px-4 py-1 bg-[#F42A41] text-white rounded hover:bg-red-700 transition text-sm"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>

                <div className="p-6">
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-gray-600">📍 Location</p>
                      <p className="font-semibold text-gray-900">{job.location || 'Not specified'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">💰 Salary</p>
                      <p className="font-semibold text-gray-900">{job.salary || 'Competitive'}</p>
                    </div>
                  </div>
                  
                  {job.description && (
                    <div className="mb-4 pb-4 border-b border-gray-200">
                      <p className="text-sm text-gray-600 mb-2">Description</p>
                      <p className="text-gray-700">{job.description}</p>
                    </div>
                  )}

                  <p className="text-xs text-gray-500">
                    Posted by {job.poster?.name || 'Alumni'} • {new Date(job.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
