import api from '@/lib/api';

export interface SignUpData {
  email: string;
  password: string;
  full_name: string;
  role: 'teacher' | 'learner';
}

export interface SignInData {
  email: string;
  password: string;
}

export const authService = {
  signUp: async (data: SignUpData) => {
    const response = await api.post('/auth/signup', data);
    return response.data;
  },

  signIn: async (data: SignInData) => {
    const response = await api.post('/auth/signin', data);
    if (response.data.session) {
      localStorage.setItem('access_token', response.data.session.access_token);
      localStorage.setItem('refresh_token', response.data.session.refresh_token);
    }
    return response.data;
  },

  signOut: async () => {
    await api.post('/auth/signout');
    localStorage.clear();
  },

  getMe: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },
};
