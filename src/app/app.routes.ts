import { Routes } from '@angular/router';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Services } from './pages/services/services';
import { Cybersecurity } from './pages/services/cybersecurity/cybersecurity';
import { Home } from './pages/home/home';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'home', redirectTo: '', pathMatch: 'full' },
    { path: 'about', component: About },
    { path: 'contact', component: Contact },
    { path: 'services', component: Services },
    { path: 'services/cybersecurity', component: Cybersecurity },
    { path: '**', redirectTo: '' },
];

