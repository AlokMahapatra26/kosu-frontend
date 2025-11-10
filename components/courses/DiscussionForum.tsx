'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import api from '@/lib/api';
import { useAuthStore } from '@/store/authStore';

interface DiscussionForumProps {
  courseId: string;
  isEnrolled: boolean;
}

export default function DiscussionForum({ courseId, isEnrolled }: DiscussionForumProps) {
  const router = useRouter();
  const { user } = useAuthStore();
  const [discussions, setDiscussions] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isEnrolled) {
      loadDiscussions();
    }
  }, [courseId, isEnrolled]);

  const loadDiscussions = async () => {
    try {
      const response = await api.get(`/courses/${courseId}/discussions`);
      setDiscussions(response.data.discussions || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/courses/discussions', {
        course_id: courseId,
        title,
        content,
      });
      setShowForm(false);
      setTitle('');
      setContent('');
      loadDiscussions();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to create discussion');
    } finally {
      setSubmitting(false);
    }
  };

  // Locked State for Non-Enrolled Users
  if (!isEnrolled) {
    return (
      <div className="text-center py-16 bg-gradient-to-br from-gray-50 to-white rounded-lg border-2 border-gray-200">
        <div className="max-w-md mx-auto space-y-4">
          <div className="text-6xl">🔒</div>
          <h3 className="text-2xl font-bold text-gray-900">Discussion Forum Locked</h3>
          <p className="text-gray-600">
            Enroll in this course to access the discussion forum and connect with other students.
          </p>
          <div className="pt-4">
            <Button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="bg-green-600 hover:bg-green-700"
            >
              Enroll Now to Unlock
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Discussion Forum</h2>
        <Button
          onClick={() => setShowForm(!showForm)}
          className="bg-green-600 hover:bg-green-700"
        >
          New Discussion
        </Button>
      </div>

      {/* New Discussion Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg border border-green-200 space-y-4">
          <h3 className="font-semibold text-lg">Start a Discussion</h3>
          <div>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Discussion title..."
              required
              className="border-green-200"
            />
          </div>
          <div>
            <Textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What's on your mind?"
              rows={4}
              required
              className="border-green-200"
            />
          </div>
          <div className="flex gap-2">
            <Button type="submit" disabled={submitting} className="bg-green-600 hover:bg-green-700">
              {submitting ? 'Posting...' : 'Post Discussion'}
            </Button>
            <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
              Cancel
            </Button>
          </div>
        </form>
      )}

      {/* Discussions List */}
      <div className="space-y-3">
        {discussions.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
            <p className="text-gray-600">No discussions yet. Start the conversation!</p>
          </div>
        ) : (
          discussions.map((discussion) => (
            <div
              key={discussion.id}
              onClick={() => router.push(`/learner/courses/${courseId}/discussion/${discussion.id}`)}
              className="bg-white p-6 rounded-lg border border-gray-200 hover:border-green-300 cursor-pointer transition-all"
            >
              <h3 className="font-semibold text-lg text-gray-900 mb-2">{discussion.title}</h3>
              <p className="text-gray-600 text-sm line-clamp-2 mb-3">{discussion.content}</p>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>by {discussion.user_name}</span>
                <div className="flex items-center gap-4">
                  <span>💬 {discussion.reply_count} replies</span>
                  <span>{new Date(discussion.created_at).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
