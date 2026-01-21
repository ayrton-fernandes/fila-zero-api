import { MockUploadRepository } from '../../infrastructure/repositories/MockUploadRepository';
import { CreateUpload } from '../../application/use-cases/CreateUpload';
import { GetUploads } from '../../application/use-cases/GetUploads';
import { GetUploadById } from '../../application/use-cases/GetUploadById';

const uploadRepository = new MockUploadRepository();

export const makeCreateUpload = () => new CreateUpload(uploadRepository);
export const makeGetUploads = () => new GetUploads(uploadRepository);
export const makeGetUploadById = () => new GetUploadById(uploadRepository);
