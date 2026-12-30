import { Course } from '../types/course';
import { computerVisionCourse } from './computerVision';
import { dataMiningCourse } from './dataMining';
import { distributedSystemsCourse } from './distributedSystems';
import { dynamicLanguagesCourse } from './dynamicLanguages';
import { mobileCommunicationCourse } from './mobileCommunication';

export const COURSES: Course[] = [
  computerVisionCourse,
  dataMiningCourse,
  distributedSystemsCourse,
  dynamicLanguagesCourse,
  mobileCommunicationCourse,
];

export function getCourseBySlug(slug: string | undefined): Course | undefined {
  if (!slug) return undefined;
  return COURSES.find((c) => c.slug === slug);
}
