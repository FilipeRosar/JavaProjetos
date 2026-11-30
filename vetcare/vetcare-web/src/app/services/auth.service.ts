import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
import { API } from '../core/api';
import { SessionUser } from '../core/models';

const KEY = 'vetcare.user';

@Injectable({providedIn: 'root'})
export class AuthService {
    private http = inject(HttpClient);

    readonly user = signal<SessionUser | null>(this.read());
    readonly logged = computed(() => this.user() !== null);

    login(email: string, password: string) {
        return this.http.post<SessionUser>(`${API}/auth/login`, {email, password}).pipe(
            tap((user) =>{
                localStorage.setItem(KEY, JSON.stringify(user));
                this.user.set(user);
            })
        )
    }
    register(data: {name: string, email: string, password: string}) {
        return this.http.post<SessionUser>(`${API}/auth/register`, data).pipe(
            tap((user) =>{
                localStorage.setItem(KEY, JSON.stringify(user));
                this.user.set(user);
            })
        )
    }
    logout() {
        localStorage.removeItem(KEY);
        this.user.set(null);
    }

    private read(): SessionUser | null {
        try{
            const raw = localStorage.getItem(KEY);
            return raw ? JSON.parse(raw) as SessionUser : null;
        } catch {
            return null;
        }
    }
}