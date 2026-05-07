import { CommonModule } from '@angular/common';
import { Component, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { ColorChangeDirective } from '../../directives/colorChange';
import { ObjectServices } from '../../services/object-services';

@Component({
  selector: 'app-home',
  imports: [FormsModule, CommonModule , ColorChangeDirective],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  constructor(private objectServices: ObjectServices) { }

  title = signal('Welcome to MyOnlineShopping!');

  secondTitle: string = "Find the best products at unbeatable prices.";

  imgurl: string = "assets/img.jpeg";

  searchValue: string = "Product Search";

  showProduct1: boolean = true;

  availableProducts: string[] = ['Laptop', 'Smartphone', 'Headphones', 'Camera', 'Smartwatch'];

  status?: string;

  color: string = "red";

  ngOnInit() {
    console.log(this.objectServices.title);
  }

  onButtonClick(event: Event) {
    this.showProduct1 = !this.showProduct1;
  }

  onSearchChange(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.status = inputElement.value;
  }
}
