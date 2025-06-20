import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
    constructor(private router: Router) {}

    getToken(): string | null {
        return localStorage.getItem('access_token');
    }

    logout(): void {
        localStorage.removeItem('access_token');
        this.router.navigate(['/auth/login']);
    }
}