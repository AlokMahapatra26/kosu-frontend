'use client';

import { useRef } from 'react';
import { Button } from '@/components/ui/button';

interface CertificateTemplateProps {
  userName: string;
  courseName: string;
  issuedDate: string;
  certificateId: string;
  onDownload?: () => void;
}

export default function CertificateTemplate({
  userName,
  courseName,
  issuedDate,
  certificateId,
  onDownload,
}: CertificateTemplateProps) {
  const certificateRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (!certificateRef.current) return;

    try {
      const html2canvas = (await import('html2canvas')).default;
      const jsPDF = (await import('jspdf')).default;

      const canvas = await html2canvas(certificateRef.current, {
        scale: 2,
        backgroundColor: '#ffffff',
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [canvas.width, canvas.height],
      });

      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save(`KOSU_Certificate_${certificateId.substring(0, 8)}.pdf`);

      if (onDownload) onDownload();
    } catch (error) {
      console.error('Failed to generate PDF:', error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Certificate Preview */}
      <div
        ref={certificateRef}
        className="w-full aspect-[1.414/1] bg-white border-8 border-green-600 shadow-2xl relative overflow-hidden"
        style={{ maxWidth: '800px', margin: '0 auto' }}
      >
        {/* Decorative Corner Elements */}
        <div className="absolute top-0 left-0 w-32 h-32 border-t-4 border-l-4 border-green-400"></div>
        <div className="absolute top-0 right-0 w-32 h-32 border-t-4 border-r-4 border-green-400"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 border-b-4 border-l-4 border-green-400"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 border-b-4 border-r-4 border-green-400"></div>

        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-green-50"></div>
        </div>

        {/* Content */}
        <div className="relative h-full flex flex-col items-center justify-center p-16 text-center">
          {/* Logo/Brand */}
          <div className="mb-8">
            <h1 className="text-6xl font-bold text-green-600" style={{ fontFamily: 'Outfit, sans-serif' }}>
              KOSU
            </h1>
            <p className="text-sm text-gray-600 mt-2 tracking-widest">ONLINE LEARNING PLATFORM</p>
          </div>

          {/* Certificate Title */}
          <div className="mb-8">
            <h2 className="text-4xl font-bold text-gray-800 mb-2">Certificate of Completion</h2>
            <div className="w-32 h-1 bg-green-600 mx-auto"></div>
          </div>

          {/* Main Text */}
          <div className="mb-8 space-y-4">
            <p className="text-lg text-gray-600">This is to certify that</p>
            <p className="text-5xl font-bold text-gray-900" style={{ fontFamily: 'Outfit, sans-serif' }}>
              {userName}
            </p>
            <p className="text-lg text-gray-600">has successfully completed the course</p>
            <p className="text-3xl font-semibold text-green-600 px-8">
              {courseName}
            </p>
          </div>

          {/* Date and ID */}
          <div className="mt-auto space-y-2">
            <p className="text-sm text-gray-600">
              Issued on {new Date(issuedDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
            <div className="flex items-center justify-center gap-2">
              <p className="text-xs text-gray-500">Certificate ID:</p>
              <p className="text-xs font-mono text-gray-700 bg-gray-100 px-3 py-1 rounded">
                {certificateId.substring(0, 16).toUpperCase()}
              </p>
            </div>
          </div>

          {/* Verification Link */}
          <div className="mt-4">
            <p className="text-xs text-gray-500">
              Verify at: kosu.com/verify/{certificateId.substring(0, 8)}
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center gap-4">
        <Button
          onClick={handleDownload}
          className="bg-green-600 hover:bg-green-700 px-8 my-2"
        >
          Download PDF
        </Button>
      </div>
    </div>
  );
}
