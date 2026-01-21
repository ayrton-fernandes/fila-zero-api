import { Patient, CreatePatientInput, UpdatePatientInput, ReschedulePatientInput, ExcludePatientInput } from '../entities/Patient';

export interface PatientRepository {
  findAll(): Promise<Patient[]>;
  findById(id: string): Promise<Patient | null>;
  create(input: CreatePatientInput): Promise<Patient>;
  update(id: string, data: UpdatePatientInput): Promise<Patient | null>;
  reschedule(id: string, input: ReschedulePatientInput): Promise<Patient | null>;
  exclude(id: string, input: ExcludePatientInput): Promise<Patient | null>;
}
