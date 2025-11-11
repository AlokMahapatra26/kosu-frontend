import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';

export function useCourseReviews(courseId: string) {
  return useQuery({
    queryKey: ['reviews', courseId],
    queryFn: async () => {
      const response = await api.get(`/courses/${courseId}/reviews`);
      return response.data;
    },
    enabled: !!courseId,
  });
}

export function useSubmitReview(courseId: string) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: { course_id: string; rating: number; comment: string }) => {
      const response = await api.post('/courses/reviews', data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reviews', courseId] });
    },
  });
}
