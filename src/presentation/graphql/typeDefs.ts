export const typeDefs = `#graphql
  type User {
    id: ID!
    name: String!
    email: String!
    created_at: String
  }

  type WhatsAppMessageStats {
    sent: Int!
    limit: Int!
    status: String!
    resetInfo: String!
  }

  type DashboardStats {
    totalProcessed: Int!
    totalProcessedPeriod: String!
    yesCount: Int!
    yesPercentage: Float!
    noCount: Int!
    noPercentage: Float!
    notMeCount: Int!
    notMePercentage: Float!
    pendingCount: Int!
  }

  type Upload {
    id: ID!
    batchNumber: String!
    date: String!
    registryCount: Int!
    userName: String!
  }

  type UploadFile {
    id: ID!
    batchName: String!
    fileName: String!
    fileSize: Int!
    uploadDate: String!
    uploadedBy: String!
    totalRecords: Int!
    processedRecords: Int!
    status: String!
    errorMessage: String
    created_at: String!
    updated_at: String
  }

  input CreateUploadInput {
    batchName: String!
    fileName: String!
    fileSize: Int!
    uploadedBy: String!
  }

  type StatusDistribution {
    label: String!
    count: Int!
    percentage: Float!
    color: String!
  }

  type DashboardData {
    whatsAppStats: WhatsAppMessageStats!
    stats: DashboardStats!
    recentUploads: [Upload!]!
    statusDistribution: [StatusDistribution!]!
  }

  type Pending {
    id: ID!
    cpf: String!
    name: String!
    currentPhone: String
    correctedPhone: String
    pendingReason: String!
    contactOrigin: String
    uploadId: String
    batchName: String
    status: String!
    created_at: String!
    updated_at: String
  }

  input UpdatePendingInput {
    correctedPhone: String!
    contactOrigin: String!
  }

  input ProcessPendingsInput {
    pendingIds: [ID!]!
  }

  type Patient {
    id: ID!
    solicitationNumber: String!
    name: String!
    cpf: String!
    phone: String!
    procedure: String!
    date: String!
    status: String!
    appointmentStatus: String!
    batchName: String!
    uploadId: String
    excludeReason: String
    created_at: String!
    updated_at: String
  }

  input UpdatePatientInput {
    name: String
    cpf: String
    phone: String
    procedure: String
    date: String
    status: String
    appointmentStatus: String
    batchName: String
  }

  input ReschedulePatientInput {
    newDate: String!
  }

  input ExcludePatientInput {
    reason: String!
  }

  type Query {
    users: [User]
    user(id: ID!): User
    dashboard(batchId: String): DashboardData!
    uploads: [UploadFile!]!
    upload(id: ID!): UploadFile
    pendings: [Pending!]!
    pending(id: ID!): Pending
    pendingCount: Int!
    patients: [Patient!]!
    patient(id: ID!): Patient
  }

  type Mutation {
    createUser(name: String!, email: String!): User
    updateUser(id: ID!, name: String, email: String): User
    deleteUser(id: ID!): Boolean
    createUpload(input: CreateUploadInput!): UploadFile!
    updatePatient(id: ID!, input: UpdatePatientInput!): Patient
    reschedulePatient(id: ID!, input: ReschedulePatientInput!): Patient
    excludePatient(id: ID!, input: ExcludePatientInput!): Patient
    updatePending(id: ID!, input: UpdatePendingInput!): Pending
    processSelectedPendings(input: ProcessPendingsInput!): Boolean
  }
`;
