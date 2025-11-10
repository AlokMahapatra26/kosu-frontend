'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import DashboardLayout from '@/components/auth/layout/DashboardLayout';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import api from '@/lib/api';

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
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Learning</h1>
            <p className="text-gray-600 mt-2">Continue your learning journey</p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
            </div>
          ) : enrollments.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-lg border border-green-200">
              <p className="text-gray-600 mb-4">You haven't enrolled in any courses yet</p>
              <Button
                onClick={() => router.push('/learner/courses')}
                className="bg-green-600 hover:bg-green-700"
              >
                Browse Courses
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {enrollments.map((enrollment) => (
                <Card key={enrollment.id} className="border-green-200 hover:border-green-400 transition-all">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <h3 className="font-semibold text-gray-900">{enrollment.course?.title}</h3>
                      {enrollment.is_completed && (
                        <Badge className="bg-green-600">Completed</Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">Progress</span>
                        <span className="font-semibold text-green-600">{enrollment.progress}%</span>
                      </div>
                      <Progress value={enrollment.progress} className="h-2" />
                    </div>

                    <Button
                      onClick={() => router.push(`/learner/courses/${enrollment.course_id}/learn`)}
                      className="w-full bg-green-600 hover:bg-green-700"
                    >
                      {enrollment.progress > 0 ? 'Continue Learning' : 'Start Learning'}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
