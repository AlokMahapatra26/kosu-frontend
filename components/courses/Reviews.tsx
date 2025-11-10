'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import StarRating from './StarRating';
import api from '@/lib/api';
import { useAuthStore } from '@/store/authStore';

interface ReviewsProps {
  courseId: string;
  isEnrolled: boolean;
}

export default function Reviews({ courseId, isEnrolled }: ReviewsProps) {
  const { user } = useAuthStore();
  const [reviews, setReviews] = useState<any[]>([]);
  const [avgRating, setAvgRating] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadReviews();
  }, [courseId]);

  const loadReviews = async () => {
    try {
      const response = await api.get(`/courses/${courseId}/reviews`);
      setReviews(response.data.reviews || []);
      setAvgRating(response.data.avgRating || 0);
      setTotalReviews(response.data.totalReviews || 0);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rating) return;

    setSubmitting(true);
    try {
      await api.post('/courses/reviews', {
        course_id: courseId,
        rating,
        comment,
      });
      setShowForm(false);
      setRating(0);
      setComment('');
      loadReviews();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Rating Summary */}
      <div className="bg-white p-6 rounded-lg border border-green-200">
        <div className="flex items-center gap-4">
          <div className="text-center">
            <p className="text-5xl font-bold text-gray-900">{avgRating.toFixed(1)}</p>
            <StarRating value={avgRating} size={20} />
            <p className="text-sm text-gray-600 mt-1">{totalReviews} reviews</p>
          </div>
        </div>

        {isEnrolled && !reviews.find(r => r.user_id === user?.id) && (
          <Button
            onClick={() => setShowForm(!showForm)}
            className="mt-4 bg-green-600 hover:bg-green-700"
          >
            Write a Review
          </Button>
        )}
      </div>

      {/* Review Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg border border-green-200 space-y-4">
          <h3 className="font-semibold text-lg">Write Your Review</h3>
          <div>
            <label className="block text-sm font-medium mb-2">Rating</label>
            <StarRating value={rating} edit onChange={setRating} size={32} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Comment (optional)</label>
            <Textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your experience..."
              rows={4}
              className="border-green-200"
            />
          </div>
          <div className="flex gap-2">
            <Button type="submit" disabled={!rating || submitting} className="bg-green-600 hover:bg-green-700">
              {submitting ? 'Submitting...' : 'Submit Review'}
            </Button>
            <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
              Cancel
            </Button>
          </div>
        </form>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.map((review) => (
          <div key={review.id} className="bg-white p-6 rounded-lg border border-gray-200">
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="font-semibold text-gray-900">{review.profiles?.full_name}</p>
                <StarRating value={review.rating} size={16} />
              </div>
              <p className="text-sm text-gray-500">
                {new Date(review.created_at).toLocaleDateString()}
              </p>
            </div>
            {review.comment && (
              <p className="text-gray-700 mt-2">{review.comment}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
