import { Upload, CreateUploadInput } from '../../domain/entities/Upload';
import { UploadRepository } from '../../domain/repositories/UploadRepository';

export class MockUploadRepository implements UploadRepository {
  private uploads: Upload[] = [
    {
      id: '1',
      batchName: 'Lote 001',
      fileName: 'pacientes_jan_01.xlsx',
      fileSize: 2458624, // ~2.3MB
      uploadDate: '2026-01-11T16:48:00.000Z',
      uploadedBy: 'Ana Costa',
      totalRecords: 0,
      processedRecords: 0,
      status: 'error',
      errorMessage: 'Formato de arquivo inválido',
      created_at: '2026-01-11T16:48:00.000Z',
      updated_at: '2026-01-11T16:50:00.000Z',
    },
    {
      id: '2',
      batchName: 'Lote 002',
      fileName: 'pacientes_jan_02.xlsx',
      fileSize: 5242880, // 5MB
      uploadDate: '2026-01-12T09:15:00.000Z',
      uploadedBy: 'João Santos',
      totalRecords: 243,
      processedRecords: 243,
      status: 'completed',
      created_at: '2026-01-12T09:15:00.000Z',
      updated_at: '2026-01-12T09:20:00.000Z',
    },
    {
      id: '3',
      batchName: 'Lote 003',
      fileName: 'pacientes_jan_03.xlsx',
      fileSize: 3145728, // 3MB
      uploadDate: '2026-01-13T14:32:00.000Z',
      uploadedBy: 'Maria Silva',
      totalRecords: 156,
      processedRecords: 156,
      status: 'completed',
      created_at: '2026-01-13T14:32:00.000Z',
      updated_at: '2026-01-13T14:35:00.000Z',
    },
  ];

  async create(data: CreateUploadInput): Promise<Upload> {
    const newUpload: Upload = {
      id: String(this.uploads.length + 1),
      ...data,
      uploadDate: new Date().toISOString(),
      totalRecords: 0,
      processedRecords: 0,
      status: 'pending',
      created_at: new Date().toISOString(),
    };

    this.uploads.unshift(newUpload);
    return newUpload;
  }

  async findAll(): Promise<Upload[]> {
    return this.uploads;
  }

  async findById(id: string): Promise<Upload | null> {
    return this.uploads.find((upload) => upload.id === id) || null;
  }

  async updateStatus(
    id: string,
    status: Upload['status'],
    processedRecords?: number,
    errorMessage?: string
  ): Promise<Upload | null> {
    const upload = await this.findById(id);
    if (!upload) return null;

    upload.status = status;
    if (processedRecords !== undefined) {
      upload.processedRecords = processedRecords;
    }
    if (errorMessage) {
      upload.errorMessage = errorMessage;
    }
    upload.updated_at = new Date().toISOString();

    return upload;
  }
}
