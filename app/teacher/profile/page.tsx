'use client';

import { useEffect, useState } from 'react';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import DashboardLayout from '@/components/auth/layout/DashboardLayout';
import ProfileEditForm from '@/components/profile/ProfileEditForm';
import { profileService } from '@/services/profileServices';
import { useAuthStore } from '@/store/authStore';

export default function TeacherProfile() {
  const { user } = useAuthStore();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await profileService.getProfile();
      setProfile(data.profile);
    } catch (error) {
      console.error('Failed to load profile:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute allowedRoles={['teacher']}>
      <DashboardLayout>
        <div className="max-w-2xl mx-auto space-y-8 pb-8">
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold text-gray-900">Profile Settings</h1>
            <p className="text-gray-500">Manage your account information</p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-32">
              <div className="w-8 h-8 border-2 border-gray-200 border-t-gray-900 rounded-full animate-spin"></div>
            </div>
          ) : (
            <>
              {/* Account Overview */}
              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h2 className="text-sm font-medium text-gray-900 mb-4">Account Overview</h2>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Email</p>
                    <p className="text-base text-gray-900">{user?.email}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Account Type</p>
                    <p className="text-base text-gray-900 capitalize">{user?.role}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Member Since</p>
                    <p className="text-base text-gray-900">
                      {new Date(profile?.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
              </div>

              {/* Edit Form */}
              <ProfileEditForm profile={profile} onUpdate={loadProfile} />
            </>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
