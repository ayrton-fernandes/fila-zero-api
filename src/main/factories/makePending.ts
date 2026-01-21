import { MockPendingRepository } from '../../infrastructure/repositories/MockPendingRepository';
import { GetPendings } from '../../application/use-cases/GetPendings';
import { GetPendingById } from '../../application/use-cases/GetPendingById';
import { UpdatePending } from '../../application/use-cases/UpdatePending';
import { ProcessSelectedPendings } from '../../application/use-cases/ProcessSelectedPendings';
import { GetPendingCount } from '../../application/use-cases/GetPendingCount';

const pendingRepository = new MockPendingRepository();

export const makeGetPendings = () => new GetPendings(pendingRepository);
export const makeGetPendingById = () => new GetPendingById(pendingRepository);
export const makeUpdatePending = () => new UpdatePending(pendingRepository);
export const makeProcessSelectedPendings = () => new ProcessSelectedPendings(pendingRepository);
export const makeGetPendingCount = () => new GetPendingCount(pendingRepository);
