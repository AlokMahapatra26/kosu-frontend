import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';

export function useCourseDiscussions(courseId: string, isEnrolled: boolean) {
  return useQuery({
    queryKey: ['discussions', courseId],
    queryFn: async () => {
      const response = await api.get(`/courses/${courseId}/discussions`);
      return response.data;
    },
    enabled: !!courseId && isEnrolled,
  });
}

export function useCreateDiscussion(courseId: string) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: { course_id: string; title: string; content: string }) => {
      const response = await api.post('/courses/discussions', data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['discussions', courseId] });
    },
  });
}
