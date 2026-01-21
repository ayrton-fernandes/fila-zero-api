import { UploadRepository } from '../../domain/repositories/UploadRepository';
import { Upload, CreateUploadInput } from '../../domain/entities/Upload';

export class CreateUpload {
  constructor(private uploadRepository: UploadRepository) {}

  async execute(data: CreateUploadInput): Promise<Upload> {
    return await this.uploadRepository.create(data);
  }
}
