'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/button';

export default function Home() {
  const router = useRouter();
  const { isAuthenticated, user, _hasHydrated } = useAuthStore();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    // Wait for hydration
    if (!_hasHydrated) {
      return;
    }

    setIsChecking(false);

    // Redirect if authenticated
    if (isAuthenticated && user) {
      if (user.role === 'teacher') {
        router.push('/teacher/dashboard');
      } else {
        router.push('/learner/dashboard');
      }
    }
  }, [_hasHydrated, isAuthenticated, user, router]);

  // Show loading while checking
  if (!_hasHydrated || isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white to-green-50">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center space-y-8">
          <h1 className="text-5xl font-bold text-gray-900">
            Welcome to <span className="text-green-600">LearnHub</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Your journey to mastering new skills starts here. Learn from expert instructors or share your knowledge with the world.
          </p>
          
          <div className="flex justify-center gap-4">
            <Button
              onClick={() => router.push('/signup')}
              className="bg-green-600 hover:bg-green-700 text-lg px-8 py-6 transition-all"
            >
              Get Started
            </Button>
            <Button
              onClick={() => router.push('/signin')}
              variant="outline"
              className="border-green-600 text-green-600 hover:bg-green-50 text-lg px-8 py-6 transition-all"
            >
              Sign In
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg border border-green-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Learn Anything</h3>
              <p className="text-gray-600">Access thousands of courses on various topics</p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-green-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Expert Instructors</h3>
              <p className="text-gray-600">Learn from industry professionals</p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-green-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Earn Certificates</h3>
              <p className="text-gray-600">Get recognized for your achievements</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
