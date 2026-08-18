import { Routes } from '@angular/router';
import { Home } from './home/home';
import { AdminComponent } from './admin-component/admin-component';
import { AdminAceiteComponent } from './admin-aceite-component/admin-aceite-component';
export const routes: Routes = [
    { path: '', component: Home },
    { path: 'gestion-anfintrion', component: AdminComponent },
    { path: 'gestion-aceite', component: AdminAceiteComponent },
];