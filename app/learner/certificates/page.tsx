'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import DashboardLayout from '@/components/auth/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import CertificateTemplate from '@/components/certificates/CertificateTemplate';
import { paymentService } from '@/services/paymentService';
import { useAuthStore } from '@/store/authStore';
import { Share2, ExternalLink } from 'lucide-react';

export default function CertificatesPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [certificates, setCertificates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCertificate, setSelectedCertificate] = useState<any>(null);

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

  const copyShareLink = (certificateId: string) => {
    const shareUrl = `${window.location.origin}/verify/${certificateId}`;
    navigator.clipboard.writeText(shareUrl);
    alert('Certificate link copied to clipboard!');
  };

  if (selectedCertificate) {
    return (
      <ProtectedRoute allowedRoles={['learner']}>
        <DashboardLayout>
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-semibold text-gray-900">Your Certificate</h1>
              <Button
                variant="outline"
                onClick={() => setSelectedCertificate(null)}
                className="border-gray-200 hover:border-gray-300 text-gray-900"
              >
                Back to All Certificates
              </Button>
            </div>

            <CertificateTemplate
              userName={user?.full_name || ''}
              courseName={selectedCertificate.courses?.title || ''}
              issuedDate={selectedCertificate.issued_at}
              certificateId={selectedCertificate.id}
            />

            <div className="flex justify-center gap-4">
              <Button
                variant="outline"
                onClick={() => copyShareLink(selectedCertificate.id)}
                className="border-gray-200 hover:border-gray-300 text-gray-900"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Copy Share Link
              </Button>
              <Button
                variant="outline"
                onClick={() => window.open(`/verify/${selectedCertificate.id}`, '_blank')}
                className="border-gray-200 hover:border-gray-300 text-gray-900"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Open Public Link
              </Button>
            </div>
          </div>
        </DashboardLayout>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute allowedRoles={['learner']}>
      <DashboardLayout>
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-semibold text-gray-900">My Certificates</h1>
            <p className="text-gray-500">Your course completion certificates</p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-32">
              <div className="w-8 h-8 border-2 border-gray-200 border-t-gray-900 rounded-full animate-spin"></div>
            </div>
          ) : certificates.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
              <div className="max-w-md mx-auto space-y-4">
                <h2 className="text-xl font-semibold text-gray-900">No certificates yet</h2>
                <p className="text-gray-600">Complete courses to earn certificates!</p>
                <Button
                  onClick={() => router.push('/learner/courses')}
                  className="bg-gray-900 hover:bg-gray-800 text-white mt-4"
                >
                  Browse Courses
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certificates.map((cert) => (
                <div 
                  key={cert.id} 
                  className="bg-white border border-gray-200 rounded-xl p-6 hover:border-gray-300 transition-all"
                >
                  <div className="space-y-6">
                    {/* Badge */}
                    <span className="inline-block text-xs px-3 py-1 rounded-full bg-gray-900 text-white">
                      Certificate of Completion
                    </span>

                    {/* Content */}
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold text-gray-900">{cert.courses?.title}</h3>
                      <p className="text-sm text-gray-600">
                        Awarded to <span className="font-medium">{user?.full_name}</span>
                      </p>
                    </div>
                    
                    {/* Issue Date */}
                    <div className="pt-4 border-t border-gray-100">
                      <p className="text-sm text-gray-500">
                        Issued {new Date(cert.issued_at).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-2">
                      <Button
                        onClick={() => setSelectedCertificate(cert)}
                        className="flex-1 bg-gray-900 hover:bg-gray-800 text-white"
                      >
                        View & Download
                      </Button>
                      <Button
                        onClick={() => copyShareLink(cert.id)}
                        variant="outline"
                        className="border-gray-200 hover:border-gray-300 text-gray-900"
                      >
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
