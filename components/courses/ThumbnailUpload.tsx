'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { courseService } from '@/services/courseService';
import Image from 'next/image';

interface ThumbnailUploadProps {
  currentThumbnail?: string;
  onUploadComplete: (thumbnailUrl: string) => void;
}

export default function ThumbnailUpload({ currentThumbnail, onUploadComplete }: ThumbnailUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(currentThumbnail || '');
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Image must be less than 5MB');
      return;
    }

    setError('');
    setUploading(true);

    // Preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);

    // Upload
    try {
      const data = await courseService.uploadThumbnail(file);
      onUploadComplete(data.thumbnail_url);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Upload failed');
      setPreview(currentThumbnail || '');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative w-full aspect-video bg-gray-100 rounded-lg overflow-hidden border-2 border-dashed border-gray-300">
        {preview ? (
          <img
            src={preview}
            alt="Course thumbnail"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            <div className="text-center">
              <p className="text-sm">No thumbnail</p>
              <p className="text-xs mt-1">16:9 aspect ratio recommended</p>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          disabled={uploading}
          className="hidden"
        />
        
        <Button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          variant="outline"
          className="border-green-600 text-green-600"
        >
          {uploading ? 'Uploading...' : preview ? 'Change Thumbnail' : 'Upload Thumbnail'}
        </Button>

        {preview && (
          <Button
            type="button"
            onClick={() => {
              setPreview('');
              onUploadComplete('');
              if (fileInputRef.current) fileInputRef.current.value = '';
            }}
            variant="outline"
            className="border-red-600 text-red-600"
          >
            Remove
          </Button>
        )}
      </div>

      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  );
}
