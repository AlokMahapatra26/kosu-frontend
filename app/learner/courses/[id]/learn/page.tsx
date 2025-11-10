'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import DashboardLayout from '@/components/auth/layout/DashboardLayout';
import VideoPlayer from '@/components/courses/VideoPlayer';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { courseService } from '@/services/courseService';
import { paymentService } from '@/services/paymentService';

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

      // Set first lesson or last accessed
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
      await loadCourseData(); // Reload to get updated progress

      // Move to next lesson if available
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
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
          </div>
        </DashboardLayout>
      </ProtectedRoute>
    );
  }

  if (!course || !enrollment) {
    return (
      <ProtectedRoute allowedRoles={['learner']}>
        <DashboardLayout>
          <div className="text-center py-12">
            <p className="text-gray-600">Course not found or you are not enrolled.</p>
            <Button
              onClick={() => router.push('/learner/courses')}
              className="mt-4 bg-green-600 hover:bg-green-700"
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Course Header */}
            <div className="bg-white p-6 rounded-lg border border-green-200">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{course.title}</h1>
                  <p className="text-gray-600 mt-1">by {course.teacher?.full_name}</p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => router.push('/learner/dashboard')}
                  className="border-green-600 text-green-600"
                >
                  Exit Course
                </Button>
              </div>

              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Course Progress</span>
                  <span className="font-semibold text-green-600">{enrollment.progress}%</span>
                </div>
                <Progress value={enrollment.progress} className="h-2" />
              </div>
            </div>

            {/* Video Player */}
            {currentLesson ? (
              <div className="bg-white p-6 rounded-lg border border-green-200">
                <div className="mb-4">
                  <h2 className="text-xl font-bold text-gray-900">{currentLesson.title}</h2>
                  {currentLesson.description && (
                    <p className="text-gray-600 mt-2">{currentLesson.description}</p>
                  )}
                </div>

                {currentLesson.video_url ? (
                  <>
                    <VideoPlayer
                      videoUrl={currentLesson.video_url}
                      onComplete={handleMarkComplete}
                    />
                    
                    <div className="flex justify-between items-center mt-6">
                      <Button
                        variant="outline"
                        disabled={currentLessonIndex === 0}
                        onClick={() => handleLessonSelect(course.lessons[currentLessonIndex - 1], currentLessonIndex - 1)}
                      >
                        ← Previous Lesson
                      </Button>

                      {!isLessonCompleted(currentLesson.id) && (
                        <Button
                          onClick={handleMarkComplete}
                          disabled={markingComplete}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          {markingComplete ? 'Marking...' : 'Mark as Complete'}
                        </Button>
                      )}

                      <Button
                        variant="outline"
                        disabled={currentLessonIndex === course.lessons.length - 1}
                        onClick={() => handleLessonSelect(course.lessons[currentLessonIndex + 1], currentLessonIndex + 1)}
                      >
                        Next Lesson →
                      </Button>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12 bg-gray-50 rounded">
                    <p className="text-gray-600">No video available for this lesson</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white p-6 rounded-lg border border-green-200 text-center py-12">
                <p className="text-gray-600">No lessons available yet</p>
              </div>
            )}
          </div>

          {/* Sidebar - Lesson List */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg border border-green-200 sticky top-6">
              <h3 className="font-bold text-gray-900 mb-4">Course Content</h3>
              <div className="space-y-2 max-h-[calc(100vh-200px)] overflow-y-auto">
                {course.lessons?.map((lesson: any, index: number) => (
                  <button
                    key={lesson.id}
                    onClick={() => handleLessonSelect(lesson, index)}
                    className={`w-full text-left p-3 rounded-lg border transition-all ${
                      currentLesson?.id === lesson.id
                        ? 'border-green-600 bg-green-50'
                        : 'border-gray-200 hover:border-green-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {index + 1}. {lesson.title}
                        </p>
                      </div>
                      {isLessonCompleted(lesson.id) && (
                        <Badge className="bg-green-600 text-white shrink-0">✓</Badge>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
