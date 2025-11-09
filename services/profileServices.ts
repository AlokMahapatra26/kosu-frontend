import api from '@/lib/api';

export interface UpdateProfileData {
  full_name?: string;
  bio?: string;
  avatar_url?: string;
}

export const profileService = {
  getProfile: async () => {
    const response = await api.get('/profile');
    return response.data;
  },

  updateProfile: async (data: UpdateProfileData) => {
    const response = await api.put('/profile', data);
    return response.data;
  },

  getDashboardStats: async () => {
    const response = await api.get('/profile/dashboard-stats');
    return response.data;
  },
};
