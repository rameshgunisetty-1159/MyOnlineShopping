import { Component } from '@angular/core';
import { FieldConfig } from '../../models/fieldConfig';
import { GenericFormComponent } from '../generic-form-component/generic-form-component';

@Component({
  selector: 'app-services',
  imports: [GenericFormComponent],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {

  servicesConfig: FieldConfig[] = [
  { label: 'Service Name', name: 'serviceName', type: 'text', value: '', validations: [] },
  { label: 'Description', name: 'description', type: 'text', value: '', validations: [] },
  { label: 'Price', name: 'price', type: 'number', value: '', validations: [] },
  { label: 'Category', name: 'category', type: 'select', value: '', options: [{key: '1', value: 'Electronics'}, {key: '2', value: 'Clothing'}], validations: [] },

  ];

  onFormSubmit(form: any) {
    console.log('Form submitted with values:', form.value);
  }
}
