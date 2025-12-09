import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./homepage/homepage.component').then((m) => m.HomepageComponent),
    },
    {
        path: 'events',
        loadComponent: () => import('./events/events.component').then((m) => m.EventsComponent),
    },
    {
        path: 'user-profile',
        loadComponent: () => import('./user-profile/user-profile.component').then((m) => m.UserProfileComponent),
    },
    {
        path: 'login',
        loadComponent: () => import('./auth/auth.component').then((m) => m.AuthComponent),
    },
    {
        path: 'event-detail/:id',
        loadComponent: () => import('./events/event-detail/event-detail.component').then((m) => m.EventDetailComponent),
    },
    {
        path: 'admin/performer-request',
        loadComponent: () => import('./admin/performer-request/performer-request.component').then((m) => m.PerformerRequestComponent),
    },
    {
        path: 'admin/event-form',
        loadComponent: () => import('./event-form/event-form.component').then((m) => m.EventFormComponent),
    },
    {
        path:'admin/event-request',
        loadComponent: () => import('./admin/event-request/event-request.component').then((m) => m.EventRequestComponent),
    }
];
