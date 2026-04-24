import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Course {
  id: number;
  name: string;
  progress: number;
  enrolled: boolean;
}

@Injectable({ providedIn: 'root' })
export class CourseService {

  private coursesData: Course[] = [
    { id: 1, name: 'Angular Basics',       progress: 30,  enrolled: true  },
    { id: 2, name: 'TypeScript Mastery',   progress: 70,  enrolled: true  },
    { id: 3, name: 'Web Development',      progress: 50,  enrolled: true  },
    { id: 4, name: 'React Fundamentals',   progress: 0,   enrolled: false },
    { id: 5, name: 'Node.js & Express',    progress: 0,   enrolled: false },
    { id: 6, name: 'Database with SQL',    progress: 0,   enrolled: false },
  ];

  // BehaviorSubject holds current state; any component can subscribe
  private coursesSubject = new BehaviorSubject<Course[]>([]);
  courses$ = this.coursesSubject.asObservable();

  loadCourses(): void {
    this.coursesSubject.next(this.coursesData);
  }

  enroll(courseId: number): void {
    this.coursesData = this.coursesData.map(c =>
      c.id === courseId ? { ...c, enrolled: true } : c
    );
    this.coursesSubject.next(this.coursesData);
    const course = this.coursesData.find(c => c.id === courseId);
    alert(`✅ Successfully enrolled in "${course?.name}"!`);
  }
}
