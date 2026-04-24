import { Component, OnInit } from '@angular/core';
import { CourseService, Course } from '../../core/course.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {

  enrolledCourses: Course[] = [];

  student = {
    name: 'John Doe',
    rollNo: 'CS-2021-045',
    department: 'Computer Science',
    semester: '5th Semester',
    email: 'john.doe@university.edu'
  };

  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    this.courseService.courses$.subscribe(data => {
      this.enrolledCourses = data.filter(c => c.enrolled);
    });
    this.courseService.loadCourses();
  }
}
