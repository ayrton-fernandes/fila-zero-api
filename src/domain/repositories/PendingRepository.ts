import { Pending, UpdatePendingInput } from '../entities/Pending';

export interface PendingRepository {
  findAll(): Promise<Pending[]>;
  findById(id: string): Promise<Pending | null>;
  update(id: string, data: UpdatePendingInput): Promise<Pending | null>;
  processSelected(ids: string[]): Promise<boolean>;
  countPending(): Promise<number>;
}
