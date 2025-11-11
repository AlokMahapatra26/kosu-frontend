import api from '@/lib/api';
import axios from 'axios';

export interface Course {
  id: string;
  teacher_id: string;
  title: string;
  description: string;
  price: number;
  thumbnail_url?: string;
  is_published: boolean;
  category?: string;
  teacher_name?: string;
  lesson_count?: number;
  student_count?: number;
  created_at: string;
}

export interface Lesson {
  id: string;
  course_id: string;
  title: string;
  description?: string;
  video_url?: string;
  duration: number;
  order_index: number;
  is_preview: boolean;
}

export const courseService = {
  // Get all published courses
  getAllCourses: async (params?: { category?: string; search?: string }) => {
    const response = await api.get('/courses', { params });
    return response.data;
  },

  // Get teacher's courses
  getTeacherCourses: async () => {
    const response = await api.get('/courses/teacher/my-courses');
    return response.data;
  },

  // Get single course
  getCourse: async (id: string) => {
    const response = await api.get(`/courses/${id}`);
    return response.data;
  },

  // Create course
  createCourse: async (data: {
    title: string;
    description: string;
    price: number;
    category?: string;
  }) => {
    const response = await api.post('/courses', data);
    return response.data;
  },

  // Update course
  updateCourse: async (id: string, data: any) => {
    const response = await api.put(`/courses/${id}`, data);
    return response.data;
  },

  // Delete course
  deleteCourse: async (id: string) => {
    const response = await api.delete(`/courses/${id}`);
    return response.data;
  },

  // Create lesson
  createLesson: async (data: {
    course_id: string;
    title: string;
    description?: string;
    video_url?: string;
    duration?: number;
    order_index: number;
    is_preview?: boolean;
  }) => {
    const response = await api.post('/courses/lessons', data);
    return response.data;
  },

  // Update lesson
  updateLesson: async (id: string, data: any) => {
    const response = await api.put(`/courses/lessons/${id}`, data);
    return response.data;
  },

  // Delete lesson
  deleteLesson: async (id: string) => {
    const response = await api.delete(`/courses/lessons/${id}`);
    return response.data;
  },

  // Upload video with progress
  uploadVideo: async (
    file: File,
    onProgress?: (progress: number) => void
  ) => {
    const formData = new FormData();
    formData.append('video', file);

    const response = await api.post('/courses/upload-video', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        if (progressEvent.total && onProgress) {
          const progress = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          onProgress(progress);
        }
      },
    });

    return response.data;
  },

  getMyEnrollments: async () => {
  const response = await api.get('/courses/my-enrollments');
  return response.data;
},


uploadThumbnail: async (file: File, onProgress?: (progress: number) => void) => {
  const formData = new FormData();
  formData.append('thumbnail', file);

  const response = await api.post('/courses/upload-thumbnail', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress: (progressEvent) => {
      if (progressEvent.total && onProgress) {
        const progress = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        onProgress(progress);
      }
    },
  });

  return response.data;
},

};
