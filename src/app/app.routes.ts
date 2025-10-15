import {Routes} from '@angular/router';
import {MainPage} from './pages/main-page/main-page';
import {DetailsPage} from './pages/details-page/details-page';

export const routes: Routes = [
  {
    path: 'item',
    children: [
      {
        path: ':id',
        component: DetailsPage,
      },
    ]
  },
  {
    path: '',
    component: MainPage,
  },
];
