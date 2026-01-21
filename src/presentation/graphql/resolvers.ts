import {
  makeCreateUser,
  makeGetUsers,
  makeGetUserById,
  makeUpdateUser,
  makeDeleteUser,
} from '../../main/factories/makeUser';
import { makeDashboard } from '../../main/factories/makeDashboard';
import {
  makeCreateUpload,
  makeGetUploads,
  makeGetUploadById,
} from '../../main/factories/makeUpload';
import {
  makeGetPendings,
  makeGetPendingById,
  makeUpdatePending,
  makeProcessSelectedPendings,
  makeGetPendingCount,
} from '../../main/factories/makePending';
import {
  makeGetPatients,
  makeGetPatientById,
  makeUpdatePatient,
  makeReschedulePatient,
  makeExcludePatient,
} from '../../main/factories/makePatient';

export const resolvers = {
  Query: {
    users: async () => {
      const getUsers = makeGetUsers();
      return getUsers.execute();
    },
    user: async (_: any, args: { id: string }) => {
      const getUserById = makeGetUserById();
      return getUserById.execute(args.id);
    },
    dashboard: async (_: any, args: { batchId?: string }) => {
      const getDashboard = makeDashboard();
      return getDashboard.execute(args.batchId);
    },
    uploads: async () => {
      const getUploads = makeGetUploads();
      return getUploads.execute();
    },
    upload: async (_: any, args: { id: string }) => {
      const getUploadById = makeGetUploadById();
      return getUploadById.execute(args.id);
    },
    pendings: async () => {
      const getPendings = makeGetPendings();
      return getPendings.execute();
    },
    pending: async (_: any, args: { id: string }) => {
      const getPendingById = makeGetPendingById();
      return getPendingById.execute(args.id);
    },
    pendingCount: async () => {
      const getPendingCount = makeGetPendingCount();
      return getPendingCount.execute();
    },
    patients: async () => {
      const getPatients = makeGetPatients();
      return getPatients.execute();
    },
    patient: async (_: any, args: { id: string }) => {
      const getPatientById = makeGetPatientById();
      return getPatientById.execute(args.id);
    },
  },
  Mutation: {
    createUser: async (_: any, args: { name: string; email: string }) => {
      const createUser = makeCreateUser();
      return createUser.execute(args.name, args.email);
    },
    updateUser: async (_: any, args: { id: string; name?: string; email?: string }) => {
      const updateUser = makeUpdateUser();
      const data: any = {};
      if (args.name) data.name = args.name;
      if (args.email) data.email = args.email;
      return updateUser.execute(args.id, data);
    },
    deleteUser: async (_: any, args: { id: string }) => {
      const deleteUser = makeDeleteUser();
      return deleteUser.execute(args.id);
    },
    createUpload: async (
      _: any,
      args: {
        input: {
          batchName: string;
          fileName: string;
          fileSize: number;
          uploadedBy: string;
        };
      }
    ) => {
      const createUpload = makeCreateUpload();
      return createUpload.execute(args.input);
    },
    updatePending: async (
      _: any,
      args: {
        id: string;
        input: {
          correctedPhone: string;
          contactOrigin: string;
        };
      }
    ) => {
      const updatePending = makeUpdatePending();
      return updatePending.execute(args.id, args.input);
    },
    processSelectedPendings: async (
      _: any,
      args: {
        input: {
          pendingIds: string[];
        };
      }
    ) => {
      const processSelectedPendings = makeProcessSelectedPendings();
      return processSelectedPendings.execute(args.input.pendingIds);
    },
    updatePatient: async (
      _: any,
      args: {
        id: string;
        input: any;
      }
    ) => {
      const updatePatient = makeUpdatePatient();
      return updatePatient.execute(args.id, args.input);
    },
    reschedulePatient: async (
      _: any,
      args: {
        id: string;
        input: {
          newDate: string;
        };
      }
    ) => {
      const reschedulePatient = makeReschedulePatient();
      return reschedulePatient.execute(args.id, args.input);
    },
    excludePatient: async (
      _: any,
      args: {
        id: string;
        input: {
          reason: string;
        };
      }
    ) => {
      const excludePatient = makeExcludePatient();
      return excludePatient.execute(args.id, args.input);
    },
  },
};
