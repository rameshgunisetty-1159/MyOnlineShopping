import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CoursesService {

   http: HttpClient = inject(HttpClient);

   getCourses() {
    return this.http.get('https://localhost:7196/api/Courses/GetAllCourses');
  }
}
