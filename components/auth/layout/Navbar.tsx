'use client';

import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/button';
import { authService } from '@/services/authService';

export default function Navbar() {
  const router = useRouter();
  const { user, clearUser, isAuthenticated } = useAuthStore();

  const handleSignOut = async () => {
    try {
      await authService.signOut();
      clearUser();
      router.push('/signin');
    } catch (error) {
      console.error('Sign out failed:', error);
    }
  };

  const handleNavigation = (path: string) => {
    router.push(path);
  };

  return (
    <nav className="border-b border-green-200 bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <button
              onClick={() => handleNavigation('/')}
              className="text-xl font-bold text-green-600 hover:text-green-700 transition-colors"
            >
              LearnHub
            </button>
            
            {isAuthenticated && user && (
              <div className="hidden md:flex space-x-4">
                <Button
                  variant="ghost"
                  onClick={() => handleNavigation(user.role === 'teacher' ? '/teacher/dashboard' : '/learner/dashboard')}
                  className="text-gray-700 hover:text-green-600 hover:bg-green-50 transition-all"
                >
                  Dashboard
                </Button>
                
                {user.role === 'learner' && (
                  <>
                    <Button
                      variant="ghost"
                      onClick={() => handleNavigation('/learner/courses')}
                      className="text-gray-700 hover:text-green-600 hover:bg-green-50 transition-all"
                    >
                      Browse Courses
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() => handleNavigation('/learner/my-learning')}
                      className="text-gray-700 hover:text-green-600 hover:bg-green-50 transition-all"
                    >
                      My Learning
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() => handleNavigation('/learner/certificates')}
                      className="text-gray-700 hover:text-green-600 hover:bg-green-50 transition-all"
                    >
                      Certificates
                    </Button>
                  </>
                )}
                
                {user.role === 'teacher' && (
                  <Button
                    variant="ghost"
                    onClick={() => handleNavigation('/teacher/courses')}
                    className="text-gray-700 hover:text-green-600 hover:bg-green-50 transition-all"
                  >
                    My Courses
                  </Button>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center space-x-4">
            {isAuthenticated && user ? (
              <>
                <Button
                  variant="ghost"
                  onClick={() => handleNavigation(`/${user.role}/profile`)}
                  className="text-gray-700 hover:text-green-600 hover:bg-green-50 transition-all"
                >
                  {user.full_name}
                </Button>
                <Button
                  onClick={handleSignOut}
                  variant="outline"
                  className="border-green-600 text-green-600 hover:bg-green-50 transition-all"
                >
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Button
                  onClick={() => handleNavigation('/signin')}
                  variant="ghost"
                  className="text-gray-700 hover:text-green-600 hover:bg-green-50 transition-all"
                >
                  Sign In
                </Button>
                <Button
                  onClick={() => handleNavigation('/signup')}
                  className="bg-green-600 hover:bg-green-700 transition-all"
                >
                  Sign Up
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
