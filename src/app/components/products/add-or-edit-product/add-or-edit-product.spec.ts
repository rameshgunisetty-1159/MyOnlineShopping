import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddOrEditProduct } from './add-or-edit-product';

describe('AddOrEditProduct', () => {
  let component: AddOrEditProduct;
  let fixture: ComponentFixture<AddOrEditProduct>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddOrEditProduct],
    }).compileComponents();

    fixture = TestBed.createComponent(AddOrEditProduct);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
