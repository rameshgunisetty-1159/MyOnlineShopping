import { Component, inject } from '@angular/core';
import { CoursesService } from '../../services/courses';

@Component({
  selector: 'app-courses',
  imports: [],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class Courses {

  coursesServcie: CoursesService = inject(CoursesService);

  ngOnInit() {
    this.coursesServcie.getCourses().subscribe({
      next: (data) => { console.log('Courses data:', data); },
      error: (error) => { console.error('Error fetching courses:', error); },
      complete: () => { console.log('Fetching courses completed.'); }
    });
  }
}
