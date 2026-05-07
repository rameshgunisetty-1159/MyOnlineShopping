import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ObjectServices {

  constructor(private http: HttpClient) { }

  title: string = "Object Services";

  getObjects() {
    return this.http.get('https://api.restful-api.dev/objects');
  }

  addObject(object: any) {
    return this.http.post('https://api.restful-api.dev/objects', object);
  }
}
