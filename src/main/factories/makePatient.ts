import { MockPatientRepository } from '../../infrastructure/repositories/MockPatientRepository';
import { GetPatients } from '../../application/use-cases/GetPatients';
import { GetPatientById } from '../../application/use-cases/GetPatientById';
import { UpdatePatient } from '../../application/use-cases/UpdatePatient';
import { ReschedulePatient } from '../../application/use-cases/ReschedulePatient';
import { ExcludePatient } from '../../application/use-cases/ExcludePatient';

const patientRepository = new MockPatientRepository();

export const makeGetPatients = () => {
  return new GetPatients(patientRepository);
};

export const makeGetPatientById = () => {
  return new GetPatientById(patientRepository);
};

export const makeUpdatePatient = () => {
  return new UpdatePatient(patientRepository);
};

export const makeReschedulePatient = () => {
  return new ReschedulePatient(patientRepository);
};

export const makeExcludePatient = () => {
  return new ExcludePatient(patientRepository);
};
