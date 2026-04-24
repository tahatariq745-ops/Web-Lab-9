import { Component, OnInit } from '@angular/core';
import { CourseService, Course } from '../../core/course.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  courses: Course[] = [];

  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    // Subscribe to the BehaviorSubject observable
    this.courseService.courses$.subscribe(data => {
      this.courses = data;
    });
    this.courseService.loadCourses();
  }

  // Returns only enrolled courses for the dashboard
  get enrolledCourses(): Course[] {
    return this.courses.filter(c => c.enrolled);
  }

  get averageProgress(): number {
    if (!this.enrolledCourses.length) return 0;
    const total = this.enrolledCourses.reduce((sum, c) => sum + c.progress, 0);
    return Math.round(total / this.enrolledCourses.length);
  }
}
