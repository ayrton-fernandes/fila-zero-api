import { Patient, ExcludePatientInput } from '../../domain/entities/Patient';
import { PatientRepository } from '../../domain/repositories/PatientRepository';

export class ExcludePatient {
  constructor(private patientRepository: PatientRepository) {}

  async execute(id: string, input: ExcludePatientInput): Promise<Patient | null> {
    return this.patientRepository.exclude(id, input);
  }
}
