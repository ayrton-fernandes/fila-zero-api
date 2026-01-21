import { UploadRepository } from '../../domain/repositories/UploadRepository';
import { Upload } from '../../domain/entities/Upload';

export class GetUploadById {
  constructor(private uploadRepository: UploadRepository) {}

  async execute(id: string): Promise<Upload | null> {
    return await this.uploadRepository.findById(id);
  }
}
