import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Products } from './components/products/products';
import { Services } from './components/services/services';
import { About } from './components/about/about';
import { Contact } from './components/contact/contact';
import { Error } from './components/error/error';
import { AddOrEditProduct } from './components/products/add-or-edit-product/add-or-edit-product';
import { ProductHome } from './components/products/product-home/product-home';
import { CoursesHome } from './components/courses/courses-home/courses-home';
import { Courses } from './components/courses/courses';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'home', component: Home },
    {
        path: 'products', component: ProductHome, children: [
            { path: '', component: Products },
            { path: 'add-product', component: AddOrEditProduct }
        ]
    },
    {
        path: 'courses' , component: CoursesHome, children: [
            {
                path: '', component: Courses
            }
        ]
    },
    { path: 'services', component: Services },
    { path: 'about', component: About },
    { path: 'contact', component: Contact },
    { path: 'error', component: Error },
    { path: '**', redirectTo: 'error' }
];
