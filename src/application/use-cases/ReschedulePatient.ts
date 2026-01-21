import { Patient, ReschedulePatientInput } from '../../domain/entities/Patient';
import { PatientRepository } from '../../domain/repositories/PatientRepository';

export class ReschedulePatient {
  constructor(private patientRepository: PatientRepository) {}

  async execute(id: string, input: ReschedulePatientInput): Promise<Patient | null> {
    return this.patientRepository.reschedule(id, input);
  }
}
