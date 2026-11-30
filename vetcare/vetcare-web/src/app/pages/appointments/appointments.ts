import { Component, inject, OnInit, signal } from '@angular/core';
import { Appointment, AppointmentForm, AppointmentStatus, Pet } from '../../core/models';
import { DatePipe } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { VetService } from '../../services/vet.service';

const EMPTY: AppointmentForm = { petId: '', scheduledAt: '', reason: '' };

@Component({
    selector: 'app-appointments',
    imports: [FormsModule, DatePipe],
    template: ` <div class="grid gap-6 md:grid-cols-3">
      <form #f="ngForm" (ngSubmit)="save(f)" class="card space-y-3">
        <h2 class="font-bold">Agendar consulta</h2>
        <select class="input" name="petId" [(ngModel)]="form.petId" required>
          <option value="" disabled>Selecione o pet</option>
          @for (p of pets(); track p.id) { <option [value]="p.id">{{ p.name }} — {{ p.tutorName }}</option> }
        </select>
        <input class="input" type="datetime-local" name="scheduledAt" [min]="minDate" [(ngModel)]="form.scheduledAt" required />
        <input class="input" name="reason" placeholder="Motivo da consulta" [(ngModel)]="form.reason" required maxlength="255" />
        @if (error()) { <p class="text-sm text-red-600">{{ error() }}</p> }
        <button class="btn w-full" [disabled]="f.invalid">Agendar</button>
        @if (pets().length === 0) {
          <p class="text-sm text-amber-700">Cadastre um pet antes de agendar.</p>
        }
      </form>

      <section class="card md:col-span-2">
        <h2 class="mb-3 font-bold">Consultas</h2>
        @for (a of appointments(); track a.id) {
          <div class="flex items-center justify-between gap-3 border-b py-2 last:border-0">
            <div>
              <p class="font-medium">{{ a.scheduledAt | date: 'dd/MM/yyyy HH:mm' }} · {{ a.petName }}</p>
              <p class="text-sm text-gray-600">{{ a.reason }} · Tutor: {{ a.tutorName }}</p>
            </div>
            <div class="flex items-center gap-2">
              <span class="rounded px-2 py-0.5 text-xs font-medium" [class]="badge(a.status)">{{ a.status }}</span>
              @if (a.status === 'AGENDADA') {
                <button (click)="cancel(a)" class="text-sm text-red-600 underline">Cancelar</button>
              }
            </div>
          </div>
        } @empty {
          <p class="text-sm text-gray-500">Nenhuma consulta agendada.</p>
        }
      </section>
    </div>`
})

export class Appointments {
    private vet = inject(VetService);

    pets = signal(<Pet[]>([]));
    appointments = signal(<Appointment[]>([]));
    error = signal('');
    form: AppointmentForm = { ...EMPTY };

    minDate = (() => {
        const d = new Date();
        d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
        return d.toISOString().slice(0, 16);
    })();


    constructor() { 
        this.vet.pets().subscribe({
            next: (p) => this.pets.set(p),
            error: (e) => this.error.set('Não foi possível carregar os pets')
        });
        this.load();
    }
    load() {
        this.vet.appointments().subscribe({
            next: (a) => this.appointments.set(a),
            error: (e) => this.error.set('Não foi possível carregar as consultas')
        });
    }
    save(f: NgForm){
        this.error.set('');
        this.vet.schedule(this.form).subscribe({
            next: () => {
                f.resetForm();
                this.form = { ...EMPTY };
                this.load();
            },
            error: (e) => this.error.set('Não foi possível agendar a consulta')
        })
    }
    cancel(a: Appointment){
      this.vet.cancelAppointment(a.id).subscribe({
        next: () => this.load(),
        error: (e) => this.error.set('Não foi possível cancelar a consulta')
      })
    }
    badge(s: AppointmentStatus){
        return{
            AGENDADA: 'bg-blue-100 text-blue-800',
            REALIZADA: 'bg-green-100 text-green-800',
            CANCELADA: 'bg-gray-200 text-gray-600'
        }[s];
    }
}
 