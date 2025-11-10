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
    <nav className="border-b border-gray-200 bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-8">
            <button
              onClick={() => handleNavigation('/')}
              className="text-xl font-semibold text-gray-900 hover:text-gray-600 transition-colors"
            >
              Kosu
            </button>
            
            {isAuthenticated && user && (
              <div className="hidden md:flex gap-1">
                <Button
                  variant="ghost"
                  onClick={() => handleNavigation(user.role === 'teacher' ? '/teacher/dashboard' : '/learner/dashboard')}
                  className="text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                >
                  Dashboard
                </Button>
                
                {user.role === 'learner' && (
                  <>
                    <Button
                      variant="ghost"
                      onClick={() => handleNavigation('/learner/courses')}
                      className="text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                    >
                      Browse Courses
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() => handleNavigation('/learner/my-learning')}
                      className="text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                    >
                      My Learning
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() => handleNavigation('/learner/certificates')}
                      className="text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                    >
                      Certificates
                    </Button>
                  </>
                )}
                
                {user.role === 'teacher' && (
                  <Button
                    variant="ghost"
                    onClick={() => handleNavigation('/teacher/courses')}
                    className="text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  >
                    My Courses
                  </Button>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            {isAuthenticated && user ? (
              <>
                <Button
                  variant="ghost"
                  onClick={() => handleNavigation(`/${user.role}/profile`)}
                  className="text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                >
                  {user.full_name}
                </Button>
                <Button
                  onClick={handleSignOut}
                  variant="outline"
                  className="border-gray-200 hover:border-gray-300 text-gray-900"
                >
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Button
                  onClick={() => handleNavigation('/signin')}
                  variant="ghost"
                  className="text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                >
                  Sign In
                </Button>
                <Button
                  onClick={() => handleNavigation('/signup')}
                  className="bg-gray-900 hover:bg-gray-800 text-white"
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
