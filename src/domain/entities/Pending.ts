export interface Pending {
  id: string;
  cpf: string;
  name: string;
  currentPhone?: string;
  correctedPhone?: string;
  pendingReason: 'invalid_phone' | 'incomplete_number' | 'fake_number' | 'empty_field' | 'invalid_format' | 'not_me';
  contactOrigin?: string;
  uploadId?: string;
  batchName?: string;
  status: 'pending' | 'corrected' | 'processed';
  created_at: string;
  updated_at?: string;
}

export interface UpdatePendingInput {
  correctedPhone: string;
  contactOrigin: string;
}

export interface ProcessPendingsInput {
  pendingIds: string[];
}
