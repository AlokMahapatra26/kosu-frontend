'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import DashboardLayout from '@/components/auth/layout/DashboardLayout';
import VideoPlayer from '@/components/courses/VideoPlayer';
import { Button } from '@/components/ui/button';
import { courseService } from '@/services/courseService';
import { paymentService } from '@/services/paymentService';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';

export default function LearnPage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.id as string;

  const [course, setCourse] = useState<any>(null);
  const [enrollment, setEnrollment] = useState<any>(null);
  const [currentLesson, setCurrentLesson] = useState<any>(null);
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [markingComplete, setMarkingComplete] = useState(false);

  useEffect(() => {
    loadCourseData();
  }, [courseId]);

  const loadCourseData = async () => {
    try {
      const [courseData, enrollmentData] = await Promise.all([
        courseService.getCourse(courseId),
        paymentService.getEnrollment(courseId),
      ]);

      setCourse(courseData.course);
      setEnrollment(enrollmentData.enrollment);

      if (courseData.course.lessons && courseData.course.lessons.length > 0) {
        setCurrentLesson(courseData.course.lessons[0]);
        setCurrentLessonIndex(0);
      }
    } catch (err: any) {
      console.error(err);
      if (err.response?.status === 404) {
        alert('You are not enrolled in this course');
        router.push(`/learner/courses/${courseId}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLessonSelect = (lesson: any, index: number) => {
    setCurrentLesson(lesson);
    setCurrentLessonIndex(index);
  };

  const handleMarkComplete = async () => {
    if (!currentLesson) return;

    setMarkingComplete(true);
    try {
      await paymentService.updateProgress(courseId, currentLesson.id);
      await loadCourseData();

      if (currentLessonIndex < course.lessons.length - 1) {
        const nextLesson = course.lessons[currentLessonIndex + 1];
        setCurrentLesson(nextLesson);
        setCurrentLessonIndex(currentLessonIndex + 1);
      } else {
        alert('Congratulations! You have completed the course! 🎉');
      }
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to update progress');
    } finally {
      setMarkingComplete(false);
    }
  };

  const isLessonCompleted = (lessonId: string) => {
    return enrollment?.completed_lessons?.includes(lessonId) || false;
  };

  if (loading) {
    return (
      <ProtectedRoute allowedRoles={['learner']}>
        <DashboardLayout>
          <div className="flex items-center justify-center py-32">
            <div className="w-8 h-8 border-2 border-gray-200 border-t-gray-900 rounded-full animate-spin"></div>
          </div>
        </DashboardLayout>
      </ProtectedRoute>
    );
  }

  if (!course || !enrollment) {
    return (
      <ProtectedRoute allowedRoles={['learner']}>
        <DashboardLayout>
          <div className="text-center py-32">
            <p className="text-gray-600 mb-4">Course not found or you are not enrolled.</p>
            <Button
              onClick={() => router.push('/learner/courses')}
              className="bg-gray-900 hover:bg-gray-800 text-white"
            >
              Browse Courses
            </Button>
          </div>
        </DashboardLayout>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute allowedRoles={['learner']}>
      <DashboardLayout>
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Course Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h1 className="text-2xl font-semibold text-gray-900">{course.title}</h1>
              <p className="text-sm text-gray-500 mt-1">by {course.teacher?.full_name}</p>
            </div>
            <Button
              variant="outline"
              onClick={() => router.push('/learner/dashboard')}
              className="border-gray-200 hover:border-gray-300 text-gray-900"
            >
              Exit Course
            </Button>
          </div>

          {/* Progress Bar */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">Course Progress</span>
              <span className="text-sm font-medium text-gray-900">{enrollment.progress}%</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div
                className="bg-gray-900 h-2 rounded-full transition-all"
                style={{ width: `${enrollment.progress}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {currentLesson ? (
                <>
                  {/* Lesson Header */}
                  <div className="space-y-2">
                    <h2 className="text-xl font-semibold text-gray-900">{currentLesson.title}</h2>
                    {currentLesson.description && (
                      <p className="text-gray-600">{currentLesson.description}</p>
                    )}
                  </div>

                  {/* Video Player */}
                  {currentLesson.video_url ? (
                    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                      <VideoPlayer
                        videoUrl={currentLesson.video_url}
                        onComplete={handleMarkComplete}
                      />
                    </div>
                  ) : (
                    <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
                      <p className="text-gray-600">No video available for this lesson</p>
                    </div>
                  )}

                  {/* Navigation Controls */}
                  <div className="flex items-center justify-between gap-4">
                    <Button
                      variant="outline"
                      disabled={currentLessonIndex === 0}
                      onClick={() => handleLessonSelect(course.lessons[currentLessonIndex - 1], currentLessonIndex - 1)}
                      className="border-gray-200 hover:border-gray-300 disabled:opacity-50"
                    >
                      <ChevronLeft className="w-4 h-4 mr-1" />
                      Previous
                    </Button>

                    {!isLessonCompleted(currentLesson.id) && (
                      <Button
                        onClick={handleMarkComplete}
                        disabled={markingComplete}
                        className="bg-gray-900 hover:bg-gray-800 text-white"
                      >
                        {markingComplete ? 'Marking...' : 'Mark as Complete'}
                      </Button>
                    )}

                    <Button
                      variant="outline"
                      disabled={currentLessonIndex === course.lessons.length - 1}
                      onClick={() => handleLessonSelect(course.lessons[currentLessonIndex + 1], currentLessonIndex + 1)}
                      className="border-gray-200 hover:border-gray-300 disabled:opacity-50"
                    >
                      Next
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </>
              ) : (
                <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
                  <p className="text-gray-600">No lessons available yet</p>
                </div>
              )}
            </div>

            {/* Sidebar - Lesson List */}
            <div className="lg:col-span-1">
              <div className="bg-white border border-gray-200 rounded-xl p-6 sticky top-6">
                <h3 className="font-semibold text-gray-900 mb-4">Course Content</h3>
                <div className="space-y-2 max-h-[calc(100vh-200px)] overflow-y-auto">
                  {course.lessons?.map((lesson: any, index: number) => (
                    <button
                      key={lesson.id}
                      onClick={() => handleLessonSelect(lesson, index)}
                      className={`w-full text-left p-3 rounded-lg border transition-all ${
                        currentLesson?.id === lesson.id
                          ? 'border-gray-900 bg-gray-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {index + 1}. {lesson.title}
                          </p>
                        </div>
                        {isLessonCompleted(lesson.id) && (
                          <div className="w-5 h-5 rounded-full bg-gray-900 flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 text-white" />
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
