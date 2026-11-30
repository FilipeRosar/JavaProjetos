import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { VetService } from '../../services/vet.service';
import { Pet, PetForm, Tutor } from '../../core/models';
import { EMPTY } from 'rxjs';

@Component({
    selector: 'app-pets',
    imports: [FormsModule, DatePipe],
     template: `
    <div class="grid gap-6 md:grid-cols-3">
      <form #f="ngForm" (ngSubmit)="save(f)" class="card space-y-3">
        <h2 class="font-bold">Novo pet</h2>
        <select class="input" name="tutorId" [(ngModel)]="form.tutorId" required>
          <option value="" disabled>Selecione o tutor</option>
          @for (t of tutors(); track t.id) { <option [value]="t.id">{{ t.name }}</option> }
        </select>
        <input class="input" name="name" placeholder="Nome do pet" [(ngModel)]="form.name" required maxlength="100" />
        <input class="input" name="species" placeholder="Espécie (cão, gato...)" [(ngModel)]="form.species" required />
        <input class="input" name="breed" placeholder="Raça (opcional)" [(ngModel)]="form.breed" />
        <input class="input" type="date" name="dataNascimento" [max]="today" [(ngModel)]="form.dataNascimento" required />
        @if (error()) { <p class="text-sm text-red-600">{{ error() }}</p> }
        <button class="btn w-full" [disabled]="f.invalid">Salvar</button>
        @if (tutors().length === 0) {
          <p class="text-sm text-amber-700">Cadastre um tutor antes de cadastrar pets.</p>
        }
      </form>

      <section class="card md:col-span-2">
        <h2 class="mb-3 font-bold">Pets</h2>
        @for (p of pets(); track p.id) {
          <div class="border-b py-2 last:border-0">
            <p class="font-medium">{{ p.name }} <span class="text-sm font-normal text-gray-500">({{ p.species }}{{ p.breed ? ' · ' + p.breed : '' }})</span></p>
            <p class="text-sm text-gray-600">Nasc.: {{ p.dataNascimento | date: 'dd/MM/yyyy' }} · Tutor: {{ p.tutorName }}</p>
          </div>
        } @empty {
          <p class="text-sm text-gray-500">Nenhum pet cadastrado.</p>
        }
      </section>
    </div>
  `,
})

export class Pets {

    private vet = inject(VetService);

    tutors = signal<Tutor[]>([]);
    pets = signal<Pet[]>([]);
    error = signal('');
    form: PetForm = {
        ...EMPTY,
        name: '',
        species: '',
        breed: null,
        dataNascimento: '',
        tutorId: ''
    };
    today = new Date().toISOString().slice(0, 10);
    
    constructor() { 
        this.vet.tutors().subscribe((t) => this.tutors.set(t), (e) => this.error.set('Não foi possível carregar os tutores'));
        this.load();
    }
    load(){
        this.vet.pets().subscribe((p) => this.pets.set(p));
    }
    save(f: NgForm){
        this.error.set('');
        this.vet.createPet(this.form).subscribe({
            next: () => {
                f.resetForm();
                this.form = {
                    ...EMPTY,
                    name: '',
                    species: '',
                    breed: null,
                    dataNascimento: '',
                    tutorId: ''
                };
                this.load();
            },
            error: (e) => this.error.set('Não foi possível salvar o pet')
        })
    }

    
}