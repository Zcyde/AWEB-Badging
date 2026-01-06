import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Directives } from './directives/directives';
import { About } from './about/about';
import { Join } from './join/join';

export const routes: Routes = [
  {path: '', component: Home},
  {path: 'partners', component: Directives},
  {path: 'about', component: About},
  {path: 'join', component: Join}
];
