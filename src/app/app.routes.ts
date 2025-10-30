import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { AboutComponent } from './about/about.component';
import { HomeComponent } from './home/home.component';
import { HousingLocationDetailComponent } from './housing-location-detail/housing-location-detail.component';
import { AddHomeLocationComponent } from './add-home-location/add-home-location.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'home',
    component: HomeComponent,
    children: [
      {
        path: 'add',
        component: AddHomeLocationComponent,
      },
    ],
  },
  {
    path: 'about',
    component: AboutComponent,
  },

  {
    path: 'home/:id',
    component: HousingLocationDetailComponent,
  },
];
