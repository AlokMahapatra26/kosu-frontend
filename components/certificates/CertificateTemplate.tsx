'use client';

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

  const handleDownload = async () => {
    try {
      const { jsPDF } = await import('jspdf');
      
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4',
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      // Background
      pdf.setFillColor(240, 253, 244);
      pdf.rect(0, 0, pageWidth, pageHeight, 'F');

      // Main Border
      pdf.setDrawColor(22, 163, 74);
      pdf.setLineWidth(5);
      pdf.rect(10, 10, pageWidth - 20, pageHeight - 20, 'S');

      // Corner decorations
      pdf.setDrawColor(74, 222, 128);
      pdf.setLineWidth(2);
      
      // Top-left
      pdf.line(15, 15, 35, 15);
      pdf.line(15, 15, 15, 35);
      
      // Top-right
      pdf.line(pageWidth - 35, 15, pageWidth - 15, 15);
      pdf.line(pageWidth - 15, 15, pageWidth - 15, 35);
      
      // Bottom-left
      pdf.line(15, pageHeight - 35, 15, pageHeight - 15);
      pdf.line(15, pageHeight - 15, 35, pageHeight - 15);
      
      // Bottom-right
      pdf.line(pageWidth - 35, pageHeight - 15, pageWidth - 15, pageHeight - 15);
      pdf.line(pageWidth - 15, pageHeight - 35, pageWidth - 15, pageHeight - 15);

      // Brand - KOSU
      pdf.setFontSize(48);
      pdf.setTextColor(22, 163, 74);
      pdf.setFont('helvetica', 'bold');
      pdf.text('KOSU', pageWidth / 2, 40, { align: 'center' });

      pdf.setFontSize(8);
      pdf.setTextColor(107, 114, 128);
      pdf.setFont('helvetica', 'normal');
      pdf.text('ONLINE LEARNING PLATFORM', pageWidth / 2, 48, { align: 'center' });

      // Title
      pdf.setFontSize(32);
      pdf.setTextColor(31, 41, 55);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Certificate of Completion', pageWidth / 2, 70, { align: 'center' });

      // Line under title
      pdf.setDrawColor(22, 163, 74);
      pdf.setLineWidth(1);
      pdf.line(pageWidth / 2 - 30, 75, pageWidth / 2 + 30, 75);

      // Body text
      pdf.setFontSize(12);
      pdf.setTextColor(107, 114, 128);
      pdf.setFont('helvetica', 'normal');
      pdf.text('This is to certify that', pageWidth / 2, 95, { align: 'center' });

      // User name
      pdf.setFontSize(36);
      pdf.setTextColor(17, 24, 39);
      pdf.setFont('helvetica', 'bold');
      pdf.text(userName, pageWidth / 2, 115, { align: 'center' });

      // Course completion text
      pdf.setFontSize(12);
      pdf.setTextColor(107, 114, 128);
      pdf.setFont('helvetica', 'normal');
      pdf.text('has successfully completed the course', pageWidth / 2, 130, { align: 'center' });

      // Course name
      pdf.setFontSize(22);
      pdf.setTextColor(22, 163, 74);
      pdf.setFont('helvetica', 'bold');
      const courseLines = pdf.splitTextToSize(courseName, pageWidth - 80);
      pdf.text(courseLines, pageWidth / 2, 145, { align: 'center' });

      // Date
      pdf.setFontSize(10);
      pdf.setTextColor(107, 114, 128);
      pdf.setFont('helvetica', 'normal');
      const formattedDate = new Date(issuedDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      pdf.text(`Issued on ${formattedDate}`, pageWidth / 2, 175, { align: 'center' });

      // Certificate ID box
      pdf.setFillColor(243, 244, 246);
      const idText = certificateId.substring(0, 16).toUpperCase();
      const idWidth = pdf.getTextWidth(idText) + 10;
      pdf.roundedRect(pageWidth / 2 - idWidth / 2, 180, idWidth, 8, 2, 2, 'F');
      
      pdf.setFontSize(8);
      pdf.setTextColor(55, 65, 81);
      pdf.text(idText, pageWidth / 2, 186, { align: 'center' });

      // Verification URL
      pdf.setFontSize(7);
      pdf.setTextColor(156, 163, 175);
      pdf.text(`Verify at: kosu.com/verify/${certificateId.substring(0, 8)}`, pageWidth / 2, 193, { align: 'center' });

      // Save
      pdf.save(`KOSU_Certificate_${certificateId.substring(0, 8)}.pdf`);

      if (onDownload) onDownload();
    } catch (error) {
      console.error('Failed to generate PDF:', error);
      alert('Failed to download certificate. Please try again.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Certificate Preview (Visual Only) */}
      <div className="w-full max-w-4xl mx-auto">
        <div className="bg-gradient-to-br from-green-50 to-white border-8 border-green-600 rounded-lg shadow-2xl p-16 text-center aspect-[1.414/1] flex flex-col justify-center relative overflow-hidden">
          {/* Decorative corners */}
          <div className="absolute top-4 left-4 w-16 h-16 border-t-4 border-l-4 border-green-400"></div>
          <div className="absolute top-4 right-4 w-16 h-16 border-t-4 border-r-4 border-green-400"></div>
          <div className="absolute bottom-4 left-4 w-16 h-16 border-b-4 border-l-4 border-green-400"></div>
          <div className="absolute bottom-4 right-4 w-16 h-16 border-b-4 border-r-4 border-green-400"></div>

          {/* Content */}
          <div className="space-y-8">
            <div>
              <h1 className="text-5xl font-bold text-green-600">KOSU</h1>
              <p className="text-xs text-gray-600 tracking-widest mt-2">ONLINE LEARNING PLATFORM</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-gray-800">Certificate of Completion</h2>
              <div className="w-32 h-1 bg-green-600 mx-auto mt-4"></div>
            </div>

            <div className="space-y-4">
              <p className="text-gray-600">This is to certify that</p>
              <p className="text-5xl font-bold text-gray-900">{userName}</p>
              <p className="text-gray-600">has successfully completed the course</p>
              <p className="text-3xl font-semibold text-green-600">{courseName}</p>
            </div>

            <div className="space-y-2 text-sm text-gray-600">
              <p>Issued on {new Date(issuedDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}</p>
              <p className="text-xs">Certificate ID: {certificateId.substring(0, 16).toUpperCase()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center gap-4">
        <Button
          onClick={handleDownload}
          className="bg-green-600 hover:bg-green-700 px-8"
        >
          Download PDF
        </Button>
      </div>
    </div>
  );
}
