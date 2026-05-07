import { Injectable } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { FieldConfig } from '../models/fieldConfig';

@Injectable({
  providedIn: 'root',
})
export class DynamicFormService {

  constructor(private fb: FormBuilder) { }

  createForm(fields: FieldConfig[]) {
    const group: any = {};
    fields.forEach((field) => {
      group[field.name] = this.fb.control(field.value || '', field.validations || []);
    });
    return this.fb.group(group);
  }
}
