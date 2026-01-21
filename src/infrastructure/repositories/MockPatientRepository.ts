import { Patient, CreatePatientInput, UpdatePatientInput, ReschedulePatientInput, ExcludePatientInput } from '../../domain/entities/Patient';
import { PatientRepository } from '../../domain/repositories/PatientRepository';

export class MockPatientRepository implements PatientRepository {
  private patients: Patient[] = [
    {
      id: '1',
      solicitationNumber: 'SOL-2026-00123',
      name: 'Carlos Eduardo Silva',
      cpf: '123.456.789-00',
      phone: '(11) 98765-4321',
      procedure: 'Consulta Cardiologia',
      date: '2026-01-15',
      status: 'sim',
      appointmentStatus: 'agendado',
      batchName: 'Lote 003',
      uploadId: '3',
      created_at: '2026-01-10T10:00:00.000Z',
    },
    {
      id: '2',
      solicitationNumber: 'SOL-2026-00124',
      name: 'Maria Fernanda Santos',
      cpf: '234.567.890-11',
      phone: '(11) 91234-5678',
      procedure: 'Exame de Sangue',
      date: '2026-01-16',
      status: 'nao',
      appointmentStatus: 'aguardando',
      batchName: 'Lote 003',
      uploadId: '3',
      created_at: '2026-01-10T10:00:00.000Z',
    },
    {
      id: '3',
      solicitationNumber: 'SOL-2026-00125',
      name: 'José Roberto Lima',
      cpf: '345.678.901-22',
      phone: '(21) 99876-5432',
      procedure: 'Raio-X Torax',
      date: '2026-01-17',
      status: 'pendente',
      appointmentStatus: 'aguardando',
      batchName: 'Lote 002',
      uploadId: '2',
      created_at: '2026-01-10T10:00:00.000Z',
    },
    {
      id: '4',
      solicitationNumber: 'SOL-2026-00126',
      name: 'Ana Paula Costa',
      cpf: '456.789.012-33',
      phone: '(31) 98765-1234',
      procedure: 'Ultrassom',
      date: '2026-01-18',
      status: 'nao_sou_eu',
      appointmentStatus: 'aguardando',
      batchName: 'Lote 002',
      uploadId: '2',
      created_at: '2026-01-10T10:00:00.000Z',
    },
    {
      id: '5',
      solicitationNumber: 'SOL-2026-00127',
      name: 'Juliana Martins',
      cpf: '567.890.123-44',
      phone: '(41) 97654-3210',
      procedure: 'Consulta Ortopedia',
      date: '2026-01-19',
      status: 'sim',
      appointmentStatus: 'ja_agendado_cmce',
      batchName: 'Lote 001',
      uploadId: '1',
      created_at: '2026-01-10T10:00:00.000Z',
    },
    {
      id: '6',
      solicitationNumber: 'SOL-2026-00128',
      name: 'Pedro Henrique Souza',
      cpf: '678.901.234-55',
      phone: '(51) 96543-2109',
      procedure: 'Exame de Vista',
      date: '2026-01-20',
      status: 'sim',
      appointmentStatus: 'remarcado',
      batchName: 'Lote 001',
      uploadId: '1',
      created_at: '2026-01-10T10:00:00.000Z',
    },
    {
      id: '7',
      solicitationNumber: 'SOL-2026-00129',
      name: 'Beatriz Almeida',
      cpf: '789.012.345-66',
      phone: '(61) 95432-1098',
      procedure: 'Consulta Dermatologia',
      date: '2026-01-21',
      status: 'aguardando',
      appointmentStatus: 'aguardando',
      batchName: 'Lote 003',
      uploadId: '3',
      created_at: '2026-01-13T14:35:00.000Z',
    },
  ];

  async findAll(): Promise<Patient[]> {
    return this.patients;
  }

  async findById(id: string): Promise<Patient | null> {
    const patient = this.patients.find((p) => p.id === id);
    return patient || null;
  }

  async create(input: CreatePatientInput): Promise<Patient> {
    const newPatient: Patient = {
      id: String(this.patients.length + 1),
      ...input,
      created_at: new Date().toISOString(),
    };
    this.patients.push(newPatient);
    return newPatient;
  }

  async update(id: string, data: UpdatePatientInput): Promise<Patient | null> {
    const index = this.patients.findIndex((p) => p.id === id);
    if (index === -1) return null;

    this.patients[index] = {
      ...this.patients[index],
      ...data,
      updated_at: new Date().toISOString(),
    };

    return this.patients[index];
  }

  async reschedule(id: string, input: ReschedulePatientInput): Promise<Patient | null> {
    const index = this.patients.findIndex((p) => p.id === id);
    if (index === -1) return null;

    this.patients[index] = {
      ...this.patients[index],
      date: input.newDate,
      appointmentStatus: 'remarcado',
      updated_at: new Date().toISOString(),
    };

    return this.patients[index];
  }

  async exclude(id: string, input: ExcludePatientInput): Promise<Patient | null> {
    const index = this.patients.findIndex((p) => p.id === id);
    if (index === -1) return null;

    this.patients[index] = {
      ...this.patients[index],
      status: 'exclusao_indicada',
      excludeReason: input.reason,
      updated_at: new Date().toISOString(),
    };

    return this.patients[index];
  }
}
