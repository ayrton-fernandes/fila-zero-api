import { Patient, UpdatePatientInput } from '../../domain/entities/Patient';
import { PatientRepository } from '../../domain/repositories/PatientRepository';

export class UpdatePatient {
  constructor(private patientRepository: PatientRepository) {}

  async execute(id: string, data: UpdatePatientInput): Promise<Patient | null> {
    return this.patientRepository.update(id, data);
  }
}
