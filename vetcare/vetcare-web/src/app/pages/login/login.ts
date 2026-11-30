import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-login',
    imports: [FormsModule, RouterLink],
    template: `
        <div class="card mx-auto mt-16 max-w-sm">
            <h1 class="mb-4 text-center text-xl font-bold">Entrar no VetCare</h1>
            <form #form="ngForm" (ngSubmit)="enter()" class="space-y-3">
                <label class="block">
                    E-mail
                    <input class="input" type="email" name="email" autocomplete="username"
                           [(ngModel)]="email" required email>
                </label>
                <label class="block">
                    Senha
                    <input class="input" type="password" name="password" autocomplete="current-password"
                           [(ngModel)]="password" required>
                </label>
                @if (error()) {
                    <p role="alert" class="text-sm text-red-600">{{ error() }}</p>
                }
                <button class="btn w-full" [disabled]="form.invalid || loading()">Entrar</button>
            </form>
            <p class="mt-4 text-center text-sm">
                <a routerLink="/cadastro" class="text-teal-700 underline">Criar conta</a>
            </p>
        </div>
    `
})

export class Login  {
   private auth = inject(AuthService);
   private router = inject(Router);

   email = '';
    password = '';
    error = signal('');
    loading = signal(false);

    enter(){
        this.loading.set(true);
        this.error.set('');
        this.auth.login(this.email, this.password).subscribe({
            next: () => {
                this.loading.set(false);
                this.router.navigateByUrl('/consultas');
            },
            error: (e) => {
                this.error.set(e.status === 401 ? 'Email ou senha inválidos' : 'Erro ao realizar login');
                this.loading.set(false);
            }
        })
    }
  
}