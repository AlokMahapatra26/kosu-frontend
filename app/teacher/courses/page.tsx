'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import DashboardLayout from '@/components/auth/layout/DashboardLayout';
import CourseCard from '@/components/courses/CourseCard';
import CreateCourseDialog from '@/components/courses/CreateCourseDialog';
import { courseService } from '@/services/courseService';

export default function TeacherCourses() {
  const router = useRouter();
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      const data = await courseService.getTeacherCourses();
      setCourses(data.courses || []);
    } catch (err: any) {
      setError('Failed to load courses');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this course?')) return;

    try {
      await courseService.deleteCourse(id);
      loadCourses();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to delete course');
    }
  };

  return (
    <ProtectedRoute allowedRoles={['teacher']}>
      <DashboardLayout>
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-semibold text-gray-900">My Courses</h1>
              <p className="text-gray-500">Manage your courses and content</p>
            </div>
            <CreateCourseDialog onSuccess={loadCourses} />
          </div>

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
              {error}
            </div>
          )}

          {loading ? (
            <div className="flex items-center justify-center py-32">
              <div className="w-8 h-8 border-2 border-gray-200 border-t-gray-900 rounded-full animate-spin"></div>
            </div>
          ) : courses.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
              <div className="max-w-md mx-auto space-y-4">
                <h2 className="text-xl font-semibold text-gray-900">No courses yet</h2>
                <p className="text-gray-600">Create your first course to get started</p>
                <div className="pt-2">
                  <CreateCourseDialog onSuccess={loadCourses} />
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  isTeacher
                  onEdit={() => router.push(`/teacher/courses/${course.id}`)}
                  onDelete={() => handleDelete(course.id)}
                />
              ))}
            </div>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
