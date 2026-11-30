import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Appointment, AppointmentForm, Pet, PetForm, Tutor, TutorForm } from '../core/models';
import { API } from '../core/api';

@Injectable({providedIn: 'root'})
export class VetService {
    constructor(private httpClient: HttpClient) { }
    
    private http = inject(HttpClient);
    
    tutors(){
        return this.http.get<Tutor[]>(`${API}/tutors`);
    }
    createTutor(b: TutorForm){
        return this.http.post<Tutor>(`${API}/tutors`, b);
    }

    pets(){
        return this.http.get<Pet[]>(`${API}/pets`);
    }
    createPet(b: PetForm){
        return this.http.post<Pet>(`${API}/pets`, b);
    }

    appointments(){
        return this.http.get<Appointment[]>(`${API}/appointments`);
    }
    schedule(b: AppointmentForm){
        return this.http.post<Appointment>(`${API}/appointments`, b);
    }
    cancelAppointment(id: string){
        return this.http.patch<Appointment>(`${API}/appointments/${id}/cancel`, {});
    }

}