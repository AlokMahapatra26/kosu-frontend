'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { courseService } from '@/services/courseService';
import { Upload, X } from 'lucide-react';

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
      <div className="relative w-full aspect-video bg-gray-50 rounded-xl overflow-hidden border border-gray-200">
        {preview ? (
          <img
            src={preview}
            alt="Course thumbnail"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            <div className="text-center space-y-2">
              <Upload className="w-8 h-8 mx-auto text-gray-300" />
              <p className="text-sm text-gray-500">No thumbnail</p>
              <p className="text-xs text-gray-400">16:9 aspect ratio recommended</p>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-3">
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
          className="border-gray-200 hover:border-gray-300 text-gray-900"
        >
          <Upload className="w-4 h-4 mr-2" />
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
            className="border-gray-200 hover:border-gray-300 text-gray-900"
          >
            <X className="w-4 h-4 mr-2" />
            Remove
          </Button>
        )}
      </div>

      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}

      <p className="text-xs text-gray-500">
        Supported formats: JPG, PNG, WebP. Max size: 5MB
      </p>
    </div>
  );
}
