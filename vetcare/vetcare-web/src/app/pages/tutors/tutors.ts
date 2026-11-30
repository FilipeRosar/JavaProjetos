import { Component, inject, signal } from '@angular/core';
import { Tutor, TutorForm } from '../../core/models';
import { FormsModule, NgForm } from '@angular/forms';
import { VetService } from '../../services/vet.service';
import { errorMessage } from '../../core/api';

const EMPTY: TutorForm = { name: '', phone: '', email: '', address: '' };

@Component({
    selector: 'app-tutors',
    imports: [FormsModule],
    template: `
     <div class="grid gap-6 md:grid-cols-3">
      <form #f="ngForm" (ngSubmit)="save(f)" class="card space-y-3">
        <h2 class="font-bold">Novo tutor</h2>
        <input class="input" name="name" placeholder="Nome" [(ngModel)]="form.name" required maxlength="100" />
        <input class="input" name="phone" placeholder="Telefone" [(ngModel)]="form.phone" required maxlength="20" />
        <input class="input" type="email" name="email" placeholder="E-mail" [(ngModel)]="form.email" required />
        <input class="input" name="address" placeholder="Endereço" [(ngModel)]="form.address" required />
        @if (error()) { <p class="text-sm text-red-600">{{ error() }}</p> }
        <button class="btn w-full" [disabled]="f.invalid">Salvar</button>
      </form>

      <section class="card md:col-span-2">
        <h2 class="mb-3 font-bold">Tutores</h2>
        @for (t of tutors(); track t.id) {
          <div class="border-b py-2 last:border-0">
            <p class="font-medium">{{ t.name }}</p>
            <p class="text-sm text-gray-600">{{ t.phone }} · {{ t.email }} · {{ t.address }}</p>
          </div>
        } @empty {
          <p class="text-sm text-gray-500">Nenhum tutor cadastrado.</p>
        }
      </section>
    </div>
    `
})

export class Tutors {
    private vet = inject(VetService);

    tutors = signal<Tutor[]>([]);
    error = signal('');
    form: TutorForm = { ...EMPTY };

    constructor() {
        this.load();
    }
    
    load() {
        this.vet.tutors().subscribe((t) => 
        this.tutors.set(t),
        (e) => this.error.set('Não foi possível carregar os tutores'));
    }
    save(f: NgForm){
        this.error.set('');
        this.vet.createTutor(this.form).subscribe({
            next: (t)=> {
                f.resetForm();
                this.form = { ...EMPTY };
                this.load();
            },
            error: (e) => this.error.set(errorMessage(e, 'Não foi possível criar o tutor'))
        })
    }
}