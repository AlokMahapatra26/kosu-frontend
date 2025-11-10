'use client';

import { useRouter } from 'next/navigation';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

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
    <Card className="border-green-200 hover:border-green-400 transition-all cursor-pointer group overflow-hidden">
      <div onClick={handleClick}>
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
          <div className="relative w-full aspect-video bg-gradient-to-br from-green-100 to-green-50 flex items-center justify-center">
            <p className="text-green-600 text-sm">No thumbnail</p>
          </div>
        )}

        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 group-hover:text-green-600 transition-colors">
                {course.title}
              </h3>
              {course.teacher_name && (
                <p className="text-sm text-gray-600 mt-1">by {course.teacher_name}</p>
              )}
            </div>
            {isTeacher && (
              <Badge variant={course.is_published ? 'default' : 'secondary'} className="ml-2">
                {course.is_published ? 'Published' : 'Draft'}
              </Badge>
            )}
          </div>
        </CardHeader>

        <CardContent className="pb-3">
          <p className="text-sm text-gray-600 line-clamp-2">{course.description}</p>
          
          <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
            {course.lesson_count !== undefined && (
              <span>{course.lesson_count} lessons</span>
            )}
            {course.student_count !== undefined && (
              <span>{course.student_count} students</span>
            )}
            {course.category && (
              <span className="text-green-600">{course.category}</span>
            )}
          </div>
        </CardContent>
      </div>

      <CardFooter className="pt-3 border-t border-gray-100 flex justify-between items-center">
        <span className="text-xl font-bold text-green-600">
          ${course.price.toFixed(2)}
        </span>

        {isTeacher ? (
          <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
            <Button
              size="sm"
              variant="outline"
              onClick={onEdit}
              className="border-green-600 text-green-600 hover:bg-green-50"
            >
              Edit
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={onDelete}
              className="border-red-600 text-red-600 hover:bg-red-50"
            >
              Delete
            </Button>
          </div>
        ) : (
          <Button
            size="sm"
            className="bg-green-600 hover:bg-green-700"
            onClick={(e) => {
              e.stopPropagation();
              handleClick();
            }}
          >
            View Course
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
