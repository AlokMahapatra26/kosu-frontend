import { useQuery } from '@tanstack/react-query';
import { paymentService } from '@/services/paymentService';

export function useEnrollment(courseId: string) {
  return useQuery({
    queryKey: ['enrollment', courseId],
    queryFn: () => paymentService.getEnrollment(courseId),
    enabled: !!courseId,
    retry: false,
  });
}

export function useCertificates() {
  return useQuery({
    queryKey: ['certificates'],
    queryFn: () => paymentService.getCertificates(),
  });
}
