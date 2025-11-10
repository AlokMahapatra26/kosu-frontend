'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import DashboardLayout from '@/components/auth/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import api from '@/lib/api';
import { ArrowUpRight } from 'lucide-react';

export default function MyLearningPage() {
  const router = useRouter();
  const [enrollments, setEnrollments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEnrollments();
  }, []);

  const loadEnrollments = async () => {
    try {
      const response = await api.get('/courses/my-enrollments');
      setEnrollments(response.data.enrollments || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute allowedRoles={['learner']}>
      <DashboardLayout>
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-semibold text-gray-900">My Learning</h1>
            <p className="text-gray-500">Continue your learning journey</p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-32">
              <div className="w-8 h-8 border-2 border-gray-200 border-t-gray-900 rounded-full animate-spin"></div>
            </div>
          ) : enrollments.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
              <div className="max-w-md mx-auto space-y-4">
                <h2 className="text-xl font-semibold text-gray-900">No courses yet</h2>
                <p className="text-gray-600">
                  You haven't enrolled in any courses yet. Browse our catalog to get started.
                </p>
                <Button
                  onClick={() => router.push('/learner/courses')}
                  className="bg-gray-900 hover:bg-gray-800 text-white mt-4"
                >
                  Browse Courses
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {enrollments.map((enrollment) => (
                <div 
                  key={enrollment.id} 
                  className="bg-white border border-gray-200 rounded-xl p-6 hover:border-gray-300 transition-all"
                >
                  <div className="space-y-6">
                    {/* Header */}
                    <div className="flex justify-between items-start gap-3">
                      <h3 className="font-semibold text-gray-900 flex-1 line-clamp-2">
                        {enrollment.course?.title}
                      </h3>
                      {enrollment.is_completed && (
                        <span className="text-xs px-2 py-1 rounded bg-gray-900 text-white shrink-0">
                          Completed
                        </span>
                      )}
                    </div>

                    {/* Progress */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">Progress</span>
                        <span className="font-medium text-gray-900">{enrollment.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                        <div
                          className="bg-gray-900 h-2 rounded-full transition-all"
                          style={{ width: `${enrollment.progress}%` }}
                        />
                      </div>
                    </div>

                    {/* Action Button */}
                    <Button
                      onClick={() => router.push(`/learner/courses/${enrollment.course_id}/learn`)}
                      className="w-full bg-gray-900 hover:bg-gray-800 text-white"
                    >
                      {enrollment.progress > 0 ? 'Continue Learning' : 'Start Learning'}
                      <ArrowUpRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
