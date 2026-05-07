import { Component } from '@angular/core';
import { ObjectServices } from '../../services/object-services';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [FormsModule, CommonModule, MatTableModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {
  objects: any[] = [];
  displayedColumns: string[] = ['id', 'name', 'color', 'capacity'];
  dataSource = new MatTableDataSource(this.objects);
  constructor(private objectServices: ObjectServices, private router: Router) { }

  ngOnInit() {
    this.objectServices.getObjects().subscribe({
      next: (data) => { this.objects = data as any[];
        this.dataSource.data = this.objects;
       },
      error: (error) => { console.error('Error fetching objects:', error); },
      complete: () => { console.log('Fetching objects completed.');
        this.objectServices.title = "Updated Object Services Title";
        console.log(this.objectServices.title);
       }
    });
  }

  addProduct() {
    this.router.navigate(['','products', 'add-product']);
  }
}
