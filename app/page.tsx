'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Footer from '@/components/auth/layout/Footer';

export default function Home() {
  const router = useRouter();
  const { isAuthenticated, user, _hasHydrated } = useAuthStore();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    if (!_hasHydrated) return;
    setIsChecking(false);
    if (isAuthenticated && user) {
      router.push(user.role === 'teacher' ? '/teacher/dashboard' : '/learner/dashboard');
    }
  }, [_hasHydrated, isAuthenticated, user, router]);

  if (!_hasHydrated || isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-8 h-8 border-2 border-gray-200 border-t-gray-900 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 
            className="text-2xl font-semibold text-gray-900 cursor-pointer"
            onClick={() => router.push('/')}
          >
            Kosu
          </h1>
          
          <div className="flex gap-3">
            <Button
              onClick={() => router.push('/signin')}
              variant="ghost"
              className="text-gray-600 hover:text-gray-900"
            >
              Sign In
            </Button>
            <Button
              onClick={() => router.push('/signup')}
              className="bg-gray-900 hover:bg-gray-800 text-white"
            >
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-block px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium mb-6">
            Start Learning Today
          </div>
          
          <h1 className="text-5xl md:text-6xl font-semibold text-gray-900 leading-tight tracking-tight">
            Learn From The Best<br />Instructors Worldwide
          </h1>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Join thousands of learners mastering new skills. Expert-led courses, 
            certificates, and a community that grows with you.
          </p>

          <div className="flex gap-4 justify-center pt-4">
            <Button
              onClick={() => router.push('/signup')}
              className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-6 text-base"
            >
              Start Learning Free
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              onClick={() => router.push('/signup')}
              variant="outline"
              className="border-2 border-gray-200 hover:border-gray-300 text-gray-900 px-8 py-6 text-base"
            >
              Become an Instructor
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto pt-16">
            {[
              { number: '10K+', label: 'Active Learners' },
              { number: '500+', label: 'Expert Instructors' },
              { number: '1K+', label: 'Courses Available' },
            ].map((stat, index) => (
              <div key={index} className="space-y-2">
                <h3 className="text-3xl font-semibold text-gray-900">{stat.number}</h3>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
              Why Choose Kosu?
            </h2>
            <p className="text-lg text-gray-600">
              Everything you need to succeed in your learning journey
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Expert Instructors', description: 'Learn from industry professionals with real-world experience' },
              { title: 'Learn Anywhere', description: 'Access courses on any device, anytime, anywhere' },
              { title: 'Get Certified', description: 'Earn certificates to showcase your achievements' },
              { title: 'Affordable Pricing', description: 'Quality education at prices that work for everyone' },
              { title: 'Lifetime Access', description: 'Once enrolled, access your courses forever' },
              { title: 'Community Support', description: 'Join a thriving community of learners and teachers' },
            ].map((feature, index) => (
              <div key={index} className="bg-white p-8 rounded-xl border border-gray-200 hover:border-gray-300 transition-colors">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
              How It Works
            </h2>
            <p className="text-lg text-gray-600">
              Start your learning journey in 4 simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: '01', title: 'Sign Up', description: 'Create your free account in seconds' },
              { number: '02', title: 'Browse Courses', description: 'Explore our catalog of expert-led courses' },
              { number: '03', title: 'Start Learning', description: 'Watch videos, complete assignments, track progress' },
              { number: '04', title: 'Get Certified', description: 'Earn certificates and showcase your skills' },
            ].map((step, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm font-semibold mx-auto">
                  {step.number}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto bg-gray-900 rounded-2xl p-16 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-white mb-4">
            Ready to Start Learning?
          </h2>
          <p className="text-lg text-gray-300 mb-8">
            Join thousands of learners already mastering new skills on Kosu
          </p>
          <Button
            onClick={() => router.push('/signup')}
            className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-6 text-base"
          >
            Get Started Now
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      {/* <footer className="bg-gray-50 border-t border-gray-200 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Kosu</h2>
              <p className="text-sm text-gray-600">Empowering learners worldwide</p>
            </div>
            
            <div className="flex gap-8 text-sm text-gray-600">
              <a className="hover:text-gray-900 cursor-pointer transition-colors">About</a>
              <a className="hover:text-gray-900 cursor-pointer transition-colors">Courses</a>
              <a className="hover:text-gray-900 cursor-pointer transition-colors">Teach</a>
              <a className="hover:text-gray-900 cursor-pointer transition-colors">Contact</a>
            </div>
          </div>
          
          <div className="text-center text-sm text-gray-500 mt-8 pt-8 border-t border-gray-200">
            © 2025 Kosu. All rights reserved.
          </div>
        </div>
      </footer> */}
      <Footer/>
    </div>
  );
}
