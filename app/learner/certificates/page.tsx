'use client';

import { useEffect, useState } from 'react';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import DashboardLayout from '@/components/auth/layout/DashboardLayout';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { paymentService } from '@/services/paymentService';
import { useAuthStore } from '@/store/authStore';

export default function CertificatesPage() {
  const { user } = useAuthStore();
  const [certificates, setCertificates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCertificates();
  }, []);

  const loadCertificates = async () => {
    try {
      const data = await paymentService.getCertificates();
      setCertificates(data.certificates || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute allowedRoles={['learner']}>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Certificates</h1>
            <p className="text-gray-600 mt-2">Your course completion certificates</p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
            </div>
          ) : certificates.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-lg border border-green-200">
              <p className="text-gray-600">No certificates yet. Complete courses to earn certificates!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certificates.map((cert) => (
                <Card key={cert.id} className="border-green-200">
                  <CardHeader>
                    <Badge className="w-fit bg-green-600">Certificate of Completion</Badge>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{cert.courses?.title}</h3>
                      <p className="text-gray-600 mt-2">
                        This certifies that <span className="font-semibold">{user?.full_name}</span> has successfully completed this course.
                      </p>
                    </div>
                    
                    <div className="pt-4 border-t border-gray-200">
                      <p className="text-sm text-gray-600">
                        Issued on: {new Date(cert.issued_at).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>

                    <div className="text-center pt-4">
                      <div className="inline-block px-6 py-3 bg-green-50 border-2 border-green-600 rounded-lg">
                        <p className="text-xs text-gray-600 mb-1">Certificate ID</p>
                        <p className="font-mono text-sm font-semibold text-green-600">{cert.id.substring(0, 16).toUpperCase()}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
