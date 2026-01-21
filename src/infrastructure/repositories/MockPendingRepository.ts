import { Pending, UpdatePendingInput } from '../../domain/entities/Pending';
import { PendingRepository } from '../../domain/repositories/PendingRepository';

export class MockPendingRepository implements PendingRepository {
  private pendings: Pending[] = [
     {
      id: '1',
      cpf: '123.456.789-00',
      name: 'Maria Silva',
      currentPhone: undefined,
      correctedPhone: undefined,
      pendingReason: 'invalid_phone',
      uploadId: '3',
      batchName: 'Lote 003',
      status: 'pending',
      created_at: '2026-01-13T14:35:00.000Z',
    },
    {
      id: '2',
      cpf: '456.789.123-00',
      name: 'João Souza',
      currentPhone: undefined,
      correctedPhone: undefined,
      pendingReason: 'not_me',
      uploadId: '3',
      batchName: 'Lote 003',
      status: 'pending',
      created_at: '2026-01-13T14:35:00.000Z',
    },
    {
      id: '3',
      cpf: '111.222.333-44',
      name: 'Roberto Carlos Mendes',
      currentPhone: '(11) 1234-567',
      correctedPhone: undefined,
      pendingReason: 'incomplete_number',
      uploadId: '3',
      batchName: 'Lote 003',
      status: 'pending',
      created_at: '2026-01-13T14:35:00.000Z',
    },
    {
      id: '4',
      cpf: '222.333.444-55',
      name: 'Patricia Souza Lima',
      currentPhone: undefined,
      correctedPhone: undefined,
      pendingReason: 'invalid_format',
      uploadId: '3',
      batchName: 'Lote 003',
      status: 'pending',
      created_at: '2026-01-13T14:35:00.000Z',
    },
    {
      id: '5',
      cpf: '333.444.555-66',
      name: 'Fernando Augusto Costa',
      currentPhone: '(00) 00000-0000',
      correctedPhone: undefined,
      pendingReason: 'fake_number',
      uploadId: '3',
      batchName: 'Lote 003',
      status: 'pending',
      created_at: '2026-01-13T14:35:00.000Z',
    },
    {
      id: '6',
      cpf: '444.555.666-77',
      name: 'Luciana Martins Rocha',
      currentPhone: undefined,
      correctedPhone: undefined,
      pendingReason: 'empty_field',
      uploadId: '3',
      batchName: 'Lote 003',
      status: 'pending',
      created_at: '2026-01-13T14:35:00.000Z',
    },
    {
      id: '7',
      cpf: '123.456.789-00',
      name: 'Maria Silva',
      currentPhone: undefined,
      correctedPhone: undefined,
      pendingReason: 'invalid_phone',
      uploadId: '3',
      batchName: 'Lote 003',
      status: 'pending',
      created_at: '2026-01-13T14:35:00.000Z',
    },
    {
      id: '8',
      cpf: '456.789.123-00',
      name: 'João Souza',
      currentPhone: undefined,
      correctedPhone: undefined,
      pendingReason: 'not_me',
      uploadId: '3',
      batchName: 'Lote 003',
      status: 'pending',
      created_at: '2026-01-13T14:35:00.000Z',
    },
    {
      id: '9',
      cpf: '111.222.333-44',
      name: 'Roberto Carlos Mendes',
      currentPhone: '(11) 1234-567',
      correctedPhone: undefined,
      pendingReason: 'incomplete_number',
      uploadId: '3',
      batchName: 'Lote 003',
      status: 'pending',
      created_at: '2026-01-13T14:35:00.000Z',
    },
    {
      id: '10',
      cpf: '222.333.444-55',
      name: 'Patricia Souza Lima',
      currentPhone: undefined,
      correctedPhone: undefined,
      pendingReason: 'invalid_format',
      uploadId: '3',
      batchName: 'Lote 003',
      status: 'pending',
      created_at: '2026-01-13T14:35:00.000Z',
    },
    {
      id: '11',
      cpf: '333.444.555-66',
      name: 'Fernando Augusto Costa',
      currentPhone: '(00) 00000-0000',
      correctedPhone: undefined,
      pendingReason: 'fake_number',
      uploadId: '3',
      batchName: 'Lote 003',
      status: 'pending',
      created_at: '2026-01-13T14:35:00.000Z',
    },
    {
      id: '12',
      cpf: '444.555.666-77',
      name: 'Luciana Martins Rocha',
      currentPhone: undefined,
      correctedPhone: undefined,
      pendingReason: 'empty_field',
      uploadId: '3',
      batchName: 'Lote 003',
      status: 'pending',
      created_at: '2026-01-13T14:35:00.000Z',
    },
  ];

  async findAll(): Promise<Pending[]> {
    return this.pendings.filter((p) => p.status === 'pending');
  }

  async findById(id: string): Promise<Pending | null> {
    return this.pendings.find((p) => p.id === id) || null;
  }

  async update(id: string, data: UpdatePendingInput): Promise<Pending | null> {
    const pending = await this.findById(id);
    if (!pending) return null;

    pending.correctedPhone = data.correctedPhone;
    pending.contactOrigin = data.contactOrigin;
    pending.status = 'corrected';
    pending.updated_at = new Date().toISOString();

    return pending;
  }

  async processSelected(ids: string[]): Promise<boolean> {
    for (const id of ids) {
      const pending = await this.findById(id);
      if (pending && pending.status === 'corrected') {
        pending.status = 'processed';
        pending.updated_at = new Date().toISOString();
      }
    }
    return true;
  }

  async countPending(): Promise<number> {
    return this.pendings.filter((p) => p.status === 'pending').length;
  }
}
