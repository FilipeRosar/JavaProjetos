import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { errorMessage } from '../../core/api';

@Component({
    selector: 'app-register',
    imports: [FormsModule, RouterLink],
    template: `
    <div class="card mx-auto mt-16 max-w-sm">
        <h1 class="mb-4 text-xl font-bold text-center">Criar conta</h1>
        <form #f="ngForm" (ngSubmit)="save()" class="space-y-3">
            <input class="input" name="name" placeholder="Nome" [(ngModel)]="form.name" required>
            <input type="email" class="input" name="email" placeholder="Email" [(ngModel)]="form.email" required>
            <input type="text" class="input" name="cpf" placeholder="CPF" [(ngModel)]="form.cpf" required>
            <input type="password" class="input" name="password" placeholder="Senha" [(ngModel)]="form.password" required>
            @if (error()){
                <p class="text-red-500">{{ error() }}</p>
            }
            <button class="btn w-full" [disabled]="f.invalid || loading()">Criar conta</button>
        </form>
        <p class="mt-4 text-center text-sm">
            Já possui uma conta? <a routerLink="/login" class="text-teal-700 underline">Entrar</a>
        </p>
    </div>
    `
})

export class Register  {
    private auth = inject(AuthService);
    private router = inject(Router);

    form = { name: '', email: '', cpf: '', password: '' };
    error = signal('');
    loading = signal(false);

    save() {
        this.loading.set(true);
        this.error.set('');
        this.auth.register(this.form).subscribe({
            next: () => this.router.navigateByUrl('/login'),
            error: (e) => {
                this.error.set(errorMessage(e, "Não foi possível criar a conta"));
                this.loading.set(false);
            }
        })
    }
}