'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';

interface CourseCardProps {
  course: {
    id: string;
    title: string;
    description: string;
    price: number;
    teacher_name?: string;
    lesson_count?: number;
    student_count?: number;
    is_published?: boolean;
    category?: string;
    thumbnail_url?: string;
  };
  isTeacher?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
}

export default function CourseCard({ course, isTeacher, onEdit, onDelete }: CourseCardProps) {
  const router = useRouter();

  const handleClick = () => {
    if (isTeacher) {
      router.push(`/teacher/courses/${course.id}`);
    } else {
      router.push(`/learner/courses/${course.id}`);
    }
  };

  return (
    <div 
      className="bg-white border border-gray-200 rounded-xl hover:border-gray-300 transition-all cursor-pointer group overflow-hidden"
      onClick={handleClick}
    >
      {/* Thumbnail */}
      {course.thumbnail_url ? (
        <div className="relative w-full aspect-video overflow-hidden bg-gray-100">
          <img
            src={course.thumbnail_url}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      ) : (
        <div className="relative w-full aspect-video bg-gray-100 flex items-center justify-center">
          <p className="text-sm text-gray-400">No thumbnail</p>
        </div>
      )}

      <div className="p-6 space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-gray-900 truncate group-hover:text-gray-600 transition-colors">
              {course.title}
            </h3>
            {course.teacher_name && (
              <p className="text-sm text-gray-500 mt-1">by {course.teacher_name}</p>
            )}
          </div>
          {isTeacher && (
            <span className={`text-xs px-2 py-1 rounded ${
              course.is_published 
                ? 'bg-gray-900 text-white' 
                : 'bg-gray-100 text-gray-600'
            }`}>
              {course.is_published ? 'Published' : 'Draft'}
            </span>
          )}
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
          {course.description}
        </p>
        
        {/* Meta Info */}
        <div className="flex items-center gap-4 text-xs text-gray-500">
          {course.lesson_count !== undefined && (
            <span>{course.lesson_count} lessons</span>
          )}
          {course.student_count !== undefined && (
            <span>{course.student_count} students</span>
          )}
          {course.category && (
            <span>{course.category}</span>
          )}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
          <span className="text-xl font-semibold text-gray-900">
            ₹{course.price.toFixed(2)}
          </span>

          {isTeacher ? (
            <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
              <Button
                size="sm"
                variant="outline"
                onClick={onEdit}
                className="border-gray-200 hover:border-gray-300 text-gray-900"
              >
                Edit
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={onDelete}
                className="border-gray-200 hover:border-gray-300 text-gray-900"
              >
                Delete
              </Button>
            </div>
          ) : (
            <Button
              size="sm"
              className="bg-gray-900 hover:bg-gray-800 text-white"
              onClick={(e) => {
                e.stopPropagation();
                handleClick();
              }}
            >
              View Course
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
