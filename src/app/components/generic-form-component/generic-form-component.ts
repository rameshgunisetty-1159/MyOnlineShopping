import { Component, EventEmitter, inject, input, Input, Output, output } from '@angular/core';
import { FieldConfig } from '../../models/fieldConfig';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DynamicFormService } from '../../services/dynamic-form-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-generic-form-component',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './generic-form-component.html',
  styleUrl: './generic-form-component.css',
})
export class GenericFormComponent {

  @Input() fields: FieldConfig[] = [];
  @Output() formSubmit = new EventEmitter<any>();
  form!: FormGroup;

  formService = inject(DynamicFormService);

  ngOnInit() {
    this.form = this.formService.createForm(this.fields || []);
  }

  submit() {
    this.formSubmit.emit(this.form);
  }

}
