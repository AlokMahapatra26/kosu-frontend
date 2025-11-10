'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import DashboardLayout from '@/components/auth/layout/DashboardLayout';
import StatsCard from '@/components/auth/dashboard/StatsCard';
import { profileService } from '@/services/profileServices';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/button';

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
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome back, {user?.full_name}!
            </h1>
            <p className="text-gray-600 mt-2">Here's what's happening with your courses</p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatsCard
                  title="Total Courses"
                  value={stats?.totalCourses || 0}
                />
                <StatsCard
                  title="Total Students"
                  value={stats?.totalStudents || 0}
                />
                <StatsCard
                  title="Total Revenue"
                  value={`$${stats?.totalRevenue || 0}`}
                />
              </div>

              <div className="bg-white p-6 rounded-lg border border-green-200">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
                <div className="space-y-3">
                  <Button
                    onClick={() => router.push('/teacher/courses')}
                    className="w-full text-left px-4 py-3 bg-green-50 hover:bg-green-100 text-green-700 rounded-lg transition-all flex items-center justify-between"
                  >
                    <span>Create New Course</span>
                    <span className="text-2xl">+</span>
                  </Button>
                  <Button
                    onClick={() => router.push('/teacher/courses')}
                    className="w-full text-left px-4 py-3 bg-green-50 hover:bg-green-100 text-green-700 rounded-lg transition-all"
                  >
                    View All Courses
                  </Button>
                  <Button
                    onClick={() => router.push('/teacher/profile')}
                    className="w-full text-left px-4 py-3 bg-green-50 hover:bg-green-100 text-green-700 rounded-lg transition-all"
                  >
                    Edit Profile
                  </Button>
                </div>
              </div>

              {/* Revenue Breakdown */}
              {stats?.totalRevenue > 0 && (
                <div className="bg-white p-6 rounded-lg border border-green-200">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Revenue Breakdown</h2>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                      <span className="text-gray-600">Your Earnings (80%)</span>
                      <span className="font-semibold text-green-600">
                        ${(stats.totalRevenue).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                      <span className="text-gray-600">Platform Fee (20%)</span>
                      <span className="font-semibold text-gray-600">
                        ${(stats.totalRevenue * 0.25).toFixed(2)}
                      </span>
                    </div>
                    <div className="border-t border-gray-200 pt-3">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-gray-900">Total Course Sales</span>
                        <span className="font-bold text-xl text-gray-900">
                          ${(stats.totalRevenue * 1.25).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Getting Started (if no courses) */}
              {stats?.totalCourses === 0 && (
                <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-lg border-2 border-green-200">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Ready to create your first course?
                  </h2>
                  <p className="text-gray-600 mb-6">
                    Share your knowledge with students around the world. Creating a course is easy!
                  </p>
                  <Button
                    onClick={() => router.push('/teacher/courses')}
                    className="bg-green-600 hover:bg-green-700 text-lg px-8 py-6"
                  >
                    Create Your First Course
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
