import { Upload, CreateUploadInput } from '../entities/Upload';

export interface UploadRepository {
  create(data: CreateUploadInput): Promise<Upload>;
  findAll(): Promise<Upload[]>;
  findById(id: string): Promise<Upload | null>;
  updateStatus(
    id: string,
    status: Upload['status'],
    processedRecords?: number,
    errorMessage?: string
  ): Promise<Upload | null>;
}
