'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import DashboardLayout from '@/components/auth/layout/DashboardLayout';
import { profileService } from '@/services/profileServices';
import { useAuthStore } from '@/store/authStore';
import { ArrowUpRight, Plus } from 'lucide-react';

export default function TeacherDashboard() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await profileService.getDashboardStats();
      setStats(data.stats);
    } catch (error) {
      console.error('Failed to load stats:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute allowedRoles={['teacher']}>
      <DashboardLayout>
        <div className="max-w-7xl mx-auto space-y-12 pb-8">
          {/* Welcome Header */}
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-semibold text-gray-900 tracking-tight">
              Welcome back, {user?.full_name}
            </h1>
            <p className="text-base text-gray-500">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-32">
              <div className="w-8 h-8 border-2 border-gray-200 border-t-gray-900 rounded-full animate-spin"></div>
            </div>
          ) : (
            <>
              {/* Stats Cards - Minimal Design */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="group bg-white border border-gray-200 rounded-xl p-8 hover:border-gray-300 transition-all">
                  <div className="flex items-start justify-between mb-8">
                    <div>
                      <p className="text-sm font-medium text-gray-500 mb-2">Total Courses</p>
                      <p className="text-4xl font-semibold text-gray-900">{stats?.totalCourses || 0}</p>
                    </div>
                    <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center group-hover:bg-gray-100 transition-colors">
                      <ArrowUpRight className="w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                  <div className="text-xs text-gray-400">Active courses published</div>
                </div>

                <div className="group bg-white border border-gray-200 rounded-xl p-8 hover:border-gray-300 transition-all">
                  <div className="flex items-start justify-between mb-8">
                    <div>
                      <p className="text-sm font-medium text-gray-500 mb-2">Total Students</p>
                      <p className="text-4xl font-semibold text-gray-900">{stats?.totalStudents || 0}</p>
                    </div>
                    <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center group-hover:bg-gray-100 transition-colors">
                      <ArrowUpRight className="w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                  <div className="text-xs text-gray-400">Enrolled learners</div>
                </div>

                <div className="group bg-white border border-gray-200 rounded-xl p-8 hover:border-gray-300 transition-all">
                  <div className="flex items-start justify-between mb-8">
                    <div>
                      <p className="text-sm font-medium text-gray-500 mb-2">Total Revenue</p>
                      <p className="text-4xl font-semibold text-gray-900">₹{stats?.totalRevenue || 0}</p>
                    </div>
                    <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center group-hover:bg-gray-100 transition-colors">
                      <ArrowUpRight className="w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                  <div className="text-xs text-gray-400">Total earnings (80%)</div>
                </div>
              </div>

              {/* Quick Actions - Clean Grid */}
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900">Quick Actions</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <button
                    onClick={() => router.push('/teacher/courses')}
                    className="group text-left p-6 bg-gray-900 hover:bg-gray-800 text-white rounded-xl transition-all"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-base font-medium">Create Course</span>
                      <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
                    </div>
                    <p className="text-sm text-gray-400">Start building a new course</p>
                  </button>

                  <button
                    onClick={() => router.push('/teacher/courses')}
                    className="group text-left p-6 bg-white border border-gray-200 hover:border-gray-300 rounded-xl transition-all"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-base font-medium text-gray-900">My Courses</span>
                      <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </div>
                    <p className="text-sm text-gray-500">View and manage courses</p>
                  </button>

                  <button
                    onClick={() => router.push('/teacher/profile')}
                    className="group text-left p-6 bg-white border border-gray-200 hover:border-gray-300 rounded-xl transition-all"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-base font-medium text-gray-900">Profile</span>
                      <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </div>
                    <p className="text-sm text-gray-500">Update your information</p>
                  </button>
                </div>
              </div>

              {/* Revenue Breakdown - Minimal Table */}
              {stats?.totalRevenue > 0 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold text-gray-900">Revenue Breakdown</h2>
                  <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                    <div className="divide-y divide-gray-100">
                      <div className="flex items-center justify-between p-6">
                        <div>
                          <p className="text-sm font-medium text-gray-900 mb-1">Your Earnings</p>
                          <p className="text-xs text-gray-500">80% of total sales</p>
                        </div>
                        <p className="text-2xl font-semibold text-gray-900">₹{(stats.totalRevenue).toFixed(2)}</p>
                      </div>
                      
                      <div className="flex items-center justify-between p-6">
                        <div>
                          <p className="text-sm font-medium text-gray-900 mb-1">Platform Fee</p>
                          <p className="text-xs text-gray-500">20% of total sales</p>
                        </div>
                        <p className="text-2xl font-semibold text-gray-500">₹{(stats.totalRevenue * 0.25).toFixed(2)}</p>
                      </div>
                      
                      <div className="flex items-center justify-between p-6 bg-gray-50">
                        <p className="text-sm font-semibold text-gray-900">Total Course Sales</p>
                        <p className="text-2xl font-bold text-gray-900">₹{(stats.totalRevenue * 1.25).toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Getting Started - Minimal CTA */}
              {stats?.totalCourses === 0 && (
                <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
                  <div className="max-w-md mx-auto space-y-4">
                    <h2 className="text-2xl font-semibold text-gray-900">
                      Create your first course
                    </h2>
                    <p className="text-gray-500">
                      Share your knowledge with students around the world. Get started in minutes.
                    </p>
                    <button
                      onClick={() => router.push('/teacher/courses')}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 hover:bg-gray-800 text-white rounded-lg font-medium transition-colors mt-4"
                    >
                      <Plus className="w-4 h-4" />
                      Create Course
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
