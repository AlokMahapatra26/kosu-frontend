'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import DashboardLayout from '@/components/auth/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import VideoUpload from '@/components/courses/VideoUpload';
import ThumbnailUpload from '@/components/courses/ThumbnailUpload';
import { courseService } from '@/services/courseService';

export default function CourseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.id as string;

  const [course, setCourse] = useState<any>(null);
  const [lessons, setLessons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [addingLesson, setAddingLesson] = useState(false);
  const [thumbnailUrl, setThumbnailUrl] = useState('');

  const [courseData, setCourseData] = useState({
    title: '',
    description: '',
    price: '',
  });

  const [newLesson, setNewLesson] = useState({
    title: '',
    description: '',
    video_url: '',
    is_preview: false,
  });

  useEffect(() => {
    loadCourse();
  }, [courseId]);

  const loadCourse = async () => {
    try {
      const data = await courseService.getCourse(courseId);
      setCourse(data.course);
      setLessons(data.course.lessons || []);
      setCourseData({
        title: data.course.title,
        description: data.course.description,
        price: data.course.price.toString(),
      });
      setThumbnailUrl(data.course.thumbnail_url || '');
    } catch (err) {
      console.error(err);
      alert('Failed to load course');
      router.push('/teacher/courses');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      await courseService.updateCourse(courseId, {
        title: courseData.title,
        description: courseData.description,
        price: parseFloat(courseData.price),
      });
      alert('Course updated successfully');
      loadCourse();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to update course');
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async () => {
    try {
      await courseService.updateCourse(courseId, {
        is_published: !course.is_published,
      });
      loadCourse();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to update course');
    }
  };

  const handleAddLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddingLesson(true);

    try {
      await courseService.createLesson({
        course_id: courseId,
        title: newLesson.title,
        description: newLesson.description,
        video_url: newLesson.video_url,
        order_index: lessons.length,
        is_preview: newLesson.is_preview,
      });

      setNewLesson({ title: '', description: '', video_url: '', is_preview: false });
      loadCourse();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to add lesson');
    } finally {
      setAddingLesson(false);
    }
  };

  const handleDeleteLesson = async (lessonId: string) => {
    if (!confirm('Delete this lesson?')) return;

    try {
      await courseService.deleteLesson(lessonId);
      loadCourse();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to delete lesson');
    }
  };

  if (loading) {
    return (
      <ProtectedRoute allowedRoles={['teacher']}>
        <DashboardLayout>
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
          </div>
        </DashboardLayout>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute allowedRoles={['teacher']}>
      <DashboardLayout>
        <div className="space-y-8">
          {/* Header */}
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{course.title}</h1>
              <div className="flex items-center gap-3 mt-2">
                <Badge variant={course.is_published ? 'default' : 'secondary'}>
                  {course.is_published ? 'Published' : 'Draft'}
                </Badge>
                <span className="text-gray-600">{lessons.length} lessons</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => router.push('/teacher/courses')}
              >
                Back to Courses
              </Button>
              <Button
                onClick={handleTogglePublish}
                className={course.is_published ? 'bg-gray-600' : 'bg-green-600'}
              >
                {course.is_published ? 'Unpublish' : 'Publish'}
              </Button>
            </div>
          </div>

          {/* Course Details Form */}
          <div className="bg-white p-6 rounded-lg border border-green-200">
            <h2 className="text-xl font-semibold mb-4">Course Details</h2>
            <form onSubmit={handleUpdateCourse} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={courseData.title}
                  onChange={(e) => setCourseData({ ...courseData, title: e.target.value })}
                  className="border-green-200"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={courseData.description}
                  onChange={(e) => setCourseData({ ...courseData, description: e.target.value })}
                  rows={4}
                  className="border-green-200"
                />
              </div>

              <div className="space-y-2">
  <Label htmlFor="price">Price (INR)</Label>
  <div className="relative">
    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
    <Input
      id="price"
      type="number"
      step="0.01"
      value={courseData.price}
      onChange={(e) => setCourseData({ ...courseData, price: e.target.value })}
      className="border-green-200 pl-8"
    />
  </div>
</div>


              <div className="space-y-2">
                <Label>Course Thumbnail</Label>
                <ThumbnailUpload
                  currentThumbnail={thumbnailUrl}
                  onUploadComplete={async (url) => {
                    setThumbnailUrl(url);
                    try {
                      await courseService.updateCourse(courseId, { thumbnail_url: url });
                    } catch (err) {
                      console.error('Failed to update thumbnail');
                    }
                  }}
                />
              </div>

              <Button type="submit" disabled={saving} className="bg-green-600 hover:bg-green-700">
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
            </form>
          </div>

          {/* Lessons Section */}
          <div className="bg-white p-6 rounded-lg border border-green-200">
            <h2 className="text-xl font-semibold mb-4">Course Lessons</h2>

            {lessons.length > 0 && (
              <div className="space-y-3 mb-6">
                {lessons.map((lesson, index) => (
                  <div
                    key={lesson.id}
                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-gray-500 font-medium">#{index + 1}</span>
                      <div>
                        <p className="font-medium">{lesson.title}</p>
                        <p className="text-sm text-gray-600">{lesson.description}</p>
                        {lesson.video_url && (
                          <p className="text-xs text-green-600 mt-1">Video uploaded</p>
                        )}
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDeleteLesson(lesson.id)}
                      className="border-red-600 text-red-600"
                    >
                      Delete
                    </Button>
                  </div>
                ))}
              </div>
            )}

            {/* Add Lesson Form */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="font-semibold mb-4">Add New Lesson</h3>
              <form onSubmit={handleAddLesson} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="lesson-title">Lesson Title</Label>
                  <Input
                    id="lesson-title"
                    value={newLesson.title}
                    onChange={(e) => setNewLesson({ ...newLesson, title: e.target.value })}
                    required
                    className="border-green-200"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="lesson-description">Description</Label>
                  <Textarea
                    id="lesson-description"
                    value={newLesson.description}
                    onChange={(e) => setNewLesson({ ...newLesson, description: e.target.value })}
                    rows={2}
                    className="border-green-200"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Video Upload</Label>
                  <VideoUpload
                    onUploadComplete={(videoUrl) => setNewLesson({ ...newLesson, video_url: videoUrl })}
                  />
                  {newLesson.video_url && (
                    <p className="text-sm text-green-600">✓ Video uploaded successfully</p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="is_preview"
                    checked={newLesson.is_preview}
                    onChange={(e) => setNewLesson({ ...newLesson, is_preview: e.target.checked })}
                    className="rounded border-green-300"
                  />
                  <Label htmlFor="is_preview" className="font-normal">
                    Allow free preview
                  </Label>
                </div>

                <Button
                  type="submit"
                  disabled={addingLesson || !newLesson.title}
                  className="bg-green-600 hover:bg-green-700"
                >
                  {addingLesson ? 'Adding...' : 'Add Lesson'}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
