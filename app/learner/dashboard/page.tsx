'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import DashboardLayout from '@/components/auth/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { profileService } from '@/services/profileServices';
import { useAuthStore } from '@/store/authStore';
import api from '@/lib/api';
import { ArrowUpRight } from 'lucide-react';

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
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="group bg-white border border-gray-200 rounded-xl p-8 hover:border-gray-300 transition-all">
                  <div className="flex items-start justify-between mb-8">
                    <div>
                      <p className="text-sm font-medium text-gray-500 mb-2">Enrolled Courses</p>
                      <p className="text-4xl font-semibold text-gray-900">{stats?.enrolledCourses || 0}</p>
                    </div>
                    <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center group-hover:bg-gray-100 transition-colors">
                      <ArrowUpRight className="w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                  <div className="text-xs text-gray-400">Total enrolled</div>
                </div>

                <div className="group bg-white border border-gray-200 rounded-xl p-8 hover:border-gray-300 transition-all">
                  <div className="flex items-start justify-between mb-8">
                    <div>
                      <p className="text-sm font-medium text-gray-500 mb-2">In Progress</p>
                      <p className="text-4xl font-semibold text-gray-900">{stats?.inProgressCourses || 0}</p>
                    </div>
                    <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center group-hover:bg-gray-100 transition-colors">
                      <ArrowUpRight className="w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                  <div className="text-xs text-gray-400">Currently learning</div>
                </div>

                <div className="group bg-white border border-gray-200 rounded-xl p-8 hover:border-gray-300 transition-all">
                  <div className="flex items-start justify-between mb-8">
                    <div>
                      <p className="text-sm font-medium text-gray-500 mb-2">Completed</p>
                      <p className="text-4xl font-semibold text-gray-900">{stats?.completedCourses || 0}</p>
                    </div>
                    <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center group-hover:bg-gray-100 transition-colors">
                      <ArrowUpRight className="w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                  <div className="text-xs text-gray-400">Courses finished</div>
                </div>
              </div>

              {/* Continue Learning */}
              {recentCourses.length > 0 ? (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold text-gray-900">Continue Learning</h2>
                  <div className="space-y-4">
                    {recentCourses.map((enrollment: any) => (
                      <div 
                        key={enrollment.id} 
                        className="bg-white border border-gray-200 rounded-xl p-6 hover:border-gray-300 transition-all"
                      >
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-gray-900 mb-4 truncate">
                              {enrollment.course?.title}
                            </p>
                            <div className="flex items-center gap-3">
                              <div className="flex-1 bg-gray-100 rounded-full h-2 max-w-md">
                                <div
                                  className="bg-gray-900 h-2 rounded-full transition-all"
                                  style={{ width: `${enrollment.progress}%` }}
                                />
                              </div>
                              <span className="text-sm text-gray-500 min-w-[45px]">
                                {enrollment.progress}%
                              </span>
                            </div>
                          </div>
                          <Button
                            onClick={() => router.push(`/learner/courses/${enrollment.course_id}/learn`)}
                            className="bg-gray-900 hover:bg-gray-800 text-white shrink-0"
                          >
                            Continue
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {stats?.enrolledCourses > 3 && (
                    <div className="text-center pt-2">
                      <Button
                        variant="outline"
                        onClick={() => router.push('/learner/my-learning')}
                        className="border-gray-200 hover:border-gray-300 text-gray-900"
                      >
                        View All Courses
                      </Button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
                  <div className="max-w-md mx-auto space-y-4">
                    <h2 className="text-xl font-semibold text-gray-900">Start Learning</h2>
                    <p className="text-gray-600">
                      You don't have any courses yet. Browse our catalog to get started.
                    </p>
                    <Button
                      onClick={() => router.push('/learner/courses')}
                      className="bg-gray-900 hover:bg-gray-800 text-white mt-4"
                    >
                      Browse Courses
                    </Button>
                  </div>
                </div>
              )}

              {/* Quick Actions */}
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900">Quick Actions</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <button
                    onClick={() => router.push('/learner/courses')}
                    className="group text-left p-6 bg-white border border-gray-200 hover:border-gray-300 rounded-xl transition-all"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-base font-medium text-gray-900">Browse Courses</span>
                      <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </div>
                    <p className="text-sm text-gray-500">Explore new courses</p>
                  </button>

                  <button
                    onClick={() => router.push('/learner/my-learning')}
                    className="group text-left p-6 bg-white border border-gray-200 hover:border-gray-300 rounded-xl transition-all"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-base font-medium text-gray-900">My Learning</span>
                      <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </div>
                    <p className="text-sm text-gray-500">View all your courses</p>
                  </button>

                  <button
                    onClick={() => router.push('/learner/certificates')}
                    className="group text-left p-6 bg-white border border-gray-200 hover:border-gray-300 rounded-xl transition-all"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-base font-medium text-gray-900">Certificates</span>
                      <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </div>
                    <p className="text-sm text-gray-500">View your achievements</p>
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
