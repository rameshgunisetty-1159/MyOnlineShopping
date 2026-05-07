import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { Form, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ObjectServices } from '../../../services/object-services';
import { Router } from '@angular/router';
import { CustomValidators } from '../../../Validators/custom-validators';
import { NoSpaceDirective } from '../../../directives/no-space';
import { GenericFormComponent } from '../../generic-form-component/generic-form-component';

@Component({
  selector: 'app-add-or-edit-product',
  imports: [FormsModule, CommonModule, ReactiveFormsModule, NoSpaceDirective , GenericFormComponent],
  templateUrl: './add-or-edit-product.html',
  styleUrl: './add-or-edit-product.css',
})
export class AddOrEditProduct {

  objectService: ObjectServices = inject(ObjectServices);
  router: Router = inject(Router);
  showProductNameError: boolean = false;
  productNameErrorDescription: string = '';
  submitted = signal(false);
sample: any;
productFormConfig = [
  { label: 'Product Name', name: 'name', type: 'text', value: '', validations: [Validators.required, Validators.minLength(3), CustomValidators.noSpaces] },
  { label: 'Color', name: 'color', type: 'text', value: '', validations: [Validators.required] },
  { label: 'Capacity', name: 'description', type: 'text', value: '' },
  { label: 'Brand', name: 'brand', type: 'text', value: '', validations: [Validators.required] },
]

  // addProduct() {
  //   this.submitted.set(true);
  //   if (this.productForm.invalid) {
  //     return;
  //   }
  //   const newProduct = this.productForm.value;
  //   this.objectService.addObject(newProduct).subscribe({
  //     next: (response) => {
  //       console.log('Product added successfully:', response);
  //       this.router.navigate(['', 'products']);
  //       },
  //       error: (error) => {
  //         console.error('Error adding product:', error);
  //       }
  //     });
  //   }

  // validateProductName() {
  //   if (this.productForm.controls.name.errors?.['required']) {
  //     this.showProductNameError = true;
  //     this.productNameErrorDescription = 'Product Name is required.';
  //   }
  //   else if (this.productForm.controls.name.errors?.['minlength']) {
  //     this.showProductNameError = true;
  //     this.productNameErrorDescription = 'Product Name must be at least 3 characters long.';
  //   }
  //   else {
  //     this.showProductNameError = false;
  //     this.productNameErrorDescription = '';
  //   }
  // }

}
