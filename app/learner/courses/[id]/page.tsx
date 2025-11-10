'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import DashboardLayout from '@/components/auth/layout/DashboardLayout';
import CheckoutForm from '@/components/payment/CheckoutForm';
import Reviews from '@/components/courses/Reviews';
import DiscussionForum from '@/components/courses/DiscussionForum';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { courseService } from '@/services/courseService';
import { paymentService } from '@/services/paymentService';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

export default function CourseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.id as string;

  const [course, setCourse] = useState<any>(null);
  const [enrollment, setEnrollment] = useState<any>(null);
  const [clientSecret, setClientSecret] = useState('');
  const [showCheckout, setShowCheckout] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'reviews' | 'discussion'>('overview');

  useEffect(() => {
    loadCourse();
    checkEnrollment();
  }, [courseId]);

  const loadCourse = async () => {
    try {
      const data = await courseService.getCourse(courseId);
      setCourse(data.course);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const checkEnrollment = async () => {
    try {
      const data = await paymentService.getEnrollment(courseId);
      setEnrollment(data.enrollment);
    } catch (err) {
      // Not enrolled
    }
  };

  const handleEnroll = async () => {
    try {
      const data = await paymentService.createPaymentIntent(courseId);
      setClientSecret(data.clientSecret);
      setShowCheckout(true);
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to start checkout');
    }
  };

  const handlePaymentSuccess = () => {
    alert('Payment successful! Welcome to the course.');
    router.push(`/learner/courses/${courseId}/learn`);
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

  return (
    <ProtectedRoute allowedRoles={['learner']}>
      <DashboardLayout>
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Course Header */}
          <div className="bg-white p-8 rounded-lg border border-green-200">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900">{course.title}</h1>
                <p className="text-gray-600 mt-2">by {course.teacher?.full_name}</p>
                {enrollment && (
                  <Badge className="mt-3">Enrolled - {enrollment.progress}% Complete</Badge>
                )}
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-green-600">₹{course.price.toFixed(2)}</p>
                <p className="text-sm text-gray-600 mt-1">{course.lessons?.length || 0} lessons</p>
              </div>
            </div>

            <p className="text-gray-700 mt-6">{course.description}</p>

            {/* Action Button */}
            <div className="mt-6">
              {enrollment ? (
                <Button
                  onClick={() => router.push(`/learner/courses/${courseId}/learn`)}
                  className="bg-green-600 hover:bg-green-700 text-lg px-8 py-6"
                >
                  Continue Learning
                </Button>
              ) : showCheckout ? null : (
                <Button
                  onClick={handleEnroll}
                  className="bg-green-600 hover:bg-green-700 text-lg px-8 py-6"
                >
                  Enroll Now
                </Button>
              )}
            </div>
          </div>

          {/* Checkout Form */}
          {showCheckout && clientSecret && (
            <div className="bg-white p-8 rounded-lg border border-green-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Complete Your Enrollment</h2>
              <Elements stripe={stripePromise} options={{ clientSecret }}>
                <CheckoutForm
                  amount={course.price}
                  courseName={course.title}
                  courseId={courseId}
                  onSuccess={handlePaymentSuccess}
                />
              </Elements>
            </div>
          )}

          {/* Tabs Navigation */}
          <div className="bg-white rounded-lg border border-green-200 overflow-hidden">
            <div className="flex border-b border-gray-200">
              {[
                { key: 'overview', label: 'Overview' },
                { key: 'reviews', label: 'Reviews' },
                { key: 'discussion', label: 'Discussion' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as any)}
                  className={`flex-1 px-6 py-4 font-medium transition-all ${
                    activeTab === tab.key
                      ? 'text-green-600 border-b-2 border-green-600 bg-green-50'
                      : 'text-gray-600 hover:text-green-600 hover:bg-gray-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="p-8">
              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Course Content</h2>
                    <p className="text-gray-600 mb-6">
                      {course.lessons?.length || 0} lessons • {enrollment ? 'Enrolled' : 'Not enrolled'}
                    </p>
                  </div>

                  <div className="space-y-3">
                    {course.lessons?.map((lesson: any, index: number) => (
                      <div
                        key={lesson.id}
                        className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-green-300 transition-all"
                      >
                        <div className="flex items-center gap-4 flex-1">
                          <span className="text-gray-500 font-medium">#{index + 1}</span>
                          <div className="flex-1">
                            <p className="font-medium text-gray-900">{lesson.title}</p>
                            {lesson.description && (
                              <p className="text-sm text-gray-600 mt-1">{lesson.description}</p>
                            )}
                          </div>
                        </div>
                        <div className="ml-4">
                          {lesson.is_preview ? (
                            <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                              Free Preview
                            </Badge>
                          ) : enrollment ? (
                            enrollment.completed_lessons?.includes(lesson.id) ? (
                              <Badge className="bg-green-600">✓ Completed</Badge>
                            ) : (
                              <Badge variant="secondary">Not Started</Badge>
                            )
                          ) : (
                            <span className="text-gray-400">🔒 Locked</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Reviews Tab */}
              {activeTab === 'reviews' && (
                <Reviews courseId={courseId} isEnrolled={!!enrollment} />
              )}

              {/* Discussion Tab */}
              {activeTab === 'discussion' && (
                <DiscussionForum courseId={courseId} isEnrolled={!!enrollment}/>
              )}
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
