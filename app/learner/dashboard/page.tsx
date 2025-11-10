'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import DashboardLayout from '@/components/auth/layout/DashboardLayout';
import StatsCard from '@/components/auth/dashboard/StatsCard';
import { Button } from '@/components/ui/button';
import { profileService } from '@/services/profileServices';
import { useAuthStore } from '@/store/authStore';
import api from '@/lib/api';

export default function LearnerDashboard() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [recentCourses, setRecentCourses] = useState<any[]>([]);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [statsData, enrollmentsData] = await Promise.all([
        profileService.getDashboardStats(),
        api.get('/courses/my-enrollments')
      ]);
      
      setStats(statsData.stats);
      setRecentCourses(enrollmentsData.data.enrollments?.slice(0, 3) || []);
    } catch (error) {
      console.error('Failed to load stats:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute allowedRoles={['learner']}>
      <DashboardLayout>
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome back, {user?.full_name}!
            </h1>
            <p className="text-gray-600 mt-2">Continue your learning journey</p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatsCard
                  title="Enrolled Courses"
                  value={stats?.enrolledCourses || 0}
                />
                <StatsCard
                  title="In Progress"
                  value={stats?.inProgressCourses || 0}
                />
                <StatsCard
                  title="Completed"
                  value={stats?.completedCourses || 0}
                />
              </div>

              {/* Recent Courses / Continue Learning */}
              {recentCourses.length > 0 ? (
                <div className="bg-white p-6 rounded-lg border border-green-200">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Continue Learning</h2>
                  <div className="space-y-3">
                    {recentCourses.map((enrollment: any) => (
                      <div key={enrollment.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-green-300 transition-all">
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">{enrollment.course?.title}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-xs">
                              <div
                                className="bg-green-600 h-2 rounded-full transition-all"
                                style={{ width: `${enrollment.progress}%` }}
                              />
                            </div>
                            <span className="text-sm text-gray-600 min-w-[45px]">{enrollment.progress}%</span>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => router.push(`/learner/courses/${enrollment.course_id}/learn`)}
                          className="ml-4 bg-green-600 hover:bg-green-700"
                        >
                          Continue
                        </Button>
                      </div>
                    ))}
                  </div>
                  
                  {stats?.enrolledCourses > 3 && (
                    <div className="mt-4 text-center">
                      <Button
                        variant="outline"
                        onClick={() => router.push('/learner/my-learning')}
                        className="border-green-600 text-green-600 hover:bg-green-50"
                      >
                        View All Courses
                      </Button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="bg-white p-6 rounded-lg border border-green-200">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Continue Learning</h2>
                  <p className="text-gray-600">You don't have any courses in progress yet.</p>
                  <Button
                    onClick={() => router.push('/learner/courses')}
                    className="mt-4 bg-green-600 hover:bg-green-700"
                  >
                    Browse Courses
                  </Button>
                </div>
              )}

              {/* Quick Actions */}
              <div className="bg-white p-6 rounded-lg border border-green-200">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <button
                    onClick={() => router.push('/learner/courses')}
                    className="text-left px-4 py-3 bg-green-50 hover:bg-green-100 text-green-700 rounded-lg transition-all"
                  >
                    Browse New Courses
                  </button>
                  <button
                    onClick={() => router.push('/learner/my-learning')}
                    className="text-left px-4 py-3 bg-green-50 hover:bg-green-100 text-green-700 rounded-lg transition-all"
                  >
                    View My Learning
                  </button>
                  <button
                    onClick={() => router.push('/learner/certificates')}
                    className="text-left px-4 py-3 bg-green-50 hover:bg-green-100 text-green-700 rounded-lg transition-all"
                  >
                    My Certificates
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
