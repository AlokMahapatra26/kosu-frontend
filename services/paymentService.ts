import api from '@/lib/api';

export const paymentService = {
  createPaymentIntent: async (courseId: string) => {
    const response = await api.post('/payment/create-payment-intent', {
      course_id: courseId,
    });
    return response.data;
  },

  getEnrollment: async (courseId: string) => {
    const response = await api.get(`/payment/enrollment/${courseId}`);
    return response.data;
  },

  updateProgress: async (courseId: string, lessonId: string) => {
    const response = await api.post('/payment/update-progress', {
      course_id: courseId,
      lesson_id: lessonId,
    });
    return response.data;
  },

  getCertificates: async () => {
    const response = await api.get('/payment/certificates');
    return response.data;
  },
};
