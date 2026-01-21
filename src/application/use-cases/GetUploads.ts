import { UploadRepository } from '../../domain/repositories/UploadRepository';
import { Upload } from '../../domain/entities/Upload';

export class GetUploads {
  constructor(private uploadRepository: UploadRepository) {}

  async execute(): Promise<Upload[]> {
    return await this.uploadRepository.findAll();
  }
}
