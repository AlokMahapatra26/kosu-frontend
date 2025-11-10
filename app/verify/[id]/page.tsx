'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import api from '@/lib/api';

export default function VerifyCertificatePage() {
  const params = useParams();
  const certificateId = params.id as string;
  const [certificate, setCertificate] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadCertificate();
  }, [certificateId]);

  const loadCertificate = async () => {
    try {
      const response = await api.get(`/payment/certificate/verify/${certificateId}`);
      setCertificate(response.data.certificate);
    } catch (err: any) {
      setError('Certificate not found or invalid');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white to-green-50">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (error || !certificate) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white to-green-50 p-4">
        <div className="text-center bg-white p-12 rounded-lg border-2 border-red-200 max-w-md">
          
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Certificate Not Found</h1>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-green-50 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="text-6xl"></div>
          <h1 className="text-4xl font-bold text-green-600">Valid Certificate</h1>
          <p className="text-gray-600">This certificate has been verified</p>
        </div>

        {/* Certificate Details */}
        <div className="bg-white p-8 rounded-lg border-2 border-green-600 shadow-xl">
          <div className="space-y-6 text-center">
            <div>
              <p className="text-sm text-gray-600 mb-2">Certificate Holder</p>
              <p className="text-3xl font-bold text-gray-900">{certificate.user_name}</p>
            </div>

            <div className="w-16 h-1 bg-green-600 mx-auto"></div>

            <div>
              <p className="text-sm text-gray-600 mb-2">Course Completed</p>
              <p className="text-2xl font-semibold text-green-600">{certificate.course_name}</p>
            </div>

            <div className="w-16 h-1 bg-green-600 mx-auto"></div>

            <div>
              <p className="text-sm text-gray-600 mb-2">Date of Issue</p>
              <p className="text-lg text-gray-900">
                {new Date(certificate.issued_at).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>

            <div className="pt-6 border-t border-gray-200">
              <p className="text-xs text-gray-500">Certificate ID</p>
              <p className="text-sm font-mono text-gray-700 mt-1">
                {certificate.id.substring(0, 16).toUpperCase()}
              </p>
            </div>
          </div>
        </div>

        {/* Branding */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-green-600" style={{ fontFamily: 'Outfit, sans-serif' }}>
            KOSU
          </h2>
          <p className="text-sm text-gray-600 mt-1">Online Learning Platform</p>
        </div>
      </div>
    </div>
  );
}
