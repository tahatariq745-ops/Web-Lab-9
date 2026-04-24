import { Component, OnInit } from '@angular/core';
import { CourseService, Course } from '../../core/course.service';

@Component({
  selector: 'app-courses',
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.css']
})
export class CoursesComponent implements OnInit {

  courses: Course[] = [];
  searchText: string = '';

  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    // Subscribe to shared state from CourseService
    this.courseService.courses$.subscribe(data => {
      this.courses = data;
    });
    this.courseService.loadCourses();
  }

  enroll(course: Course): void {
    this.courseService.enroll(course.id);
  }
}
