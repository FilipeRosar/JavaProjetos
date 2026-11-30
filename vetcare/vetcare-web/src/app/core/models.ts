

export interface SessionUser {
    id: string;
    name: string;
}

export interface Tutor{
    id: string;
    name: string;
    phone: string;
    email: string;
    address: string;
}
export type TutorForm = Omit<Tutor, 'id'>;

export interface Pet{
    id: string;
    name: string;
    species: string;
    breed: string | null;
    dataNascimento: string;
    tutorId: string;
    tutorName: string;
}
export interface PetForm{
    name: string;
    species: string;
    breed: string | null;
    dataNascimento: string;
    tutorId: string;
}
export type AppointmentStatus = 'AGENDADA' | 'CANCELADA' | 'REALIZADA';

export interface Appointment{
    id: string;
    scheduledAt: string;
    reason: string;
    status: AppointmentStatus;
    petId: string;
    petName: string;
    tutorId: string;
    tutorName: string;
}
export interface AppointmentForm{
    petId: string;
    scheduledAt: string;
    reason: string;
}