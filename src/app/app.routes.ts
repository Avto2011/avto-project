import { Routes } from '@angular/router';
import { Home } from './home/home';

export const routes: Routes = [
   {
  path : "",
  redirectTo : "home",
  pathMatch : "full"
},

{
  path : "home",
  loadComponent : () => import("./home/home").then(m => m.Home)
},

{
  path : "trains",
  loadComponent : () => import("./trains/trains").then(m => m.Trains)
},
{
  path : "**",
  loadComponent : () => import("./error/error").then(m => m.Error)

}
];
