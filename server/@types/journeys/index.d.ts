import { OtherPrisonerDetails } from '../nonAssociations'
import { Clash } from '../../services/apis/model/clash'

export interface PrisonerDetails {
  prisonerNumber: string
  lastName: string
  firstName: string
  dateOfBirth: string
  prisonName?: string | undefined
  cellLocation?: string | undefined
  prisonId?: string
  alerts?: {
    alertType: string
    alertCode: string
    active: boolean
    expired: boolean
  }[]
  alertFlags?: AlertFlagLabel[]
  csra?: string
}

export type JourneyData = {
  instanceUnixEpoch: number
  prisonerDetails?: PrisonerDetails
  isCheckAnswers?: boolean
  journeyCompleted?: boolean
  b64History?: string | undefined
  stateGuard?: boolean
  scheduleTransfer?: ScheduleTransferJourney
  planTransfer?: PlanTransferJourney
  updateTransfer?: UpdateTransferJourney
  moveTransferToPlanning?: MoveTransferToPlanningJourney
  bulkScheduleTransfer?: BulkScheduleTransferJourney
  bulkEditTransfer?: BulkEditTransferJourney
  createTransferReport?: CreateTransferReportJourney
}

type CodedDescription = {
  code: string
  description: string
  hintText?: string
}

type ScheduleTransferJourney = {
  backUrl: string
  historyQuery: string
} & Partial<{
  startDate: string
  startTime: string
  startDateWithClash: string
  startTimeWithClash: string
  clashes: Clash[] | null
  destination: CodedDescription
  destinationWithNonAssociation: CodedDescription
  nonAssociations: OtherPrisonerDetails[]
  reason: CodedDescription
  logistics: CodedDescription
  comments: string | null
  result: components['schemas']['Transfer']
}>

type PlanTransferJourney = {
  backUrl: string
  historyQuery: string
} & Partial<{
  requestedOn: string
  priority: CodedDescription
  startDate: string
  startTime: string
  destination: CodedDescription
  destinationWithNonAssociation: CodedDescription
  nonAssociations: OtherPrisonerDetails[]
  reason: CodedDescription
  logistics: CodedDescription
  comments: string | null
  result: components['schemas']['Transfer']
}>

type TransferDetails = Partial<{
  startDate: string
  startTime: string
  destination: CodedDescription
  reason: CodedDescription
  logistics: CodedDescription
  comments: string | null
}>

type BulkScheduleTransferJourney = Partial<{
  searchTerm: string
  transfers: ({ prisoner: PrisonerDetails } & TransferDetails)[]
  nonAssociations: { prisoner: PrisonerDetails; destination: string; otherPrisoners: OtherPrisonerDetails[] }[]
  lastEnteredTransfer: TransferDetails
  result: components['schemas']['BulkTransfersResponse']
}>

type BulkEditTransferJourney = {
  transfers: ({
    id?: string
    prisoner: { identifier: string; firstName: string; lastName: string }
  } & TransferDetails)[]
} & Partial<{
  startDate: string
  startTime: string
  destination: CodedDescription
  reason: CodedDescription
  logistics: CodedDescription
  comments: string | null
  selectedTransfers: string[]
  searchTerm: string
  prisonerToAdd: { identifier: string; firstName: string; lastName: string }
  nonAssociations: {
    prisoner: { identifier: string; firstName: string; lastName: string }
    destination: string
    otherPrisoners: OtherPrisonerDetails[]
  }[]
  result: components['schemas']['BulkTransfersResponse']
}>

type UpdateTransferJourney = {
  backUrl: string
  historyQuery: string
  transfer: components['schemas']['Transfer'] & { label: 'scheduled transfer' | 'planned transfer' }
} & Partial<{
  startDate: string
  startTime: string
  clashes: Clash[] | null
  destination: CodedDescription
  nonAssociations: OtherPrisonerDetails[]
  result: components['schemas']['AuditHistory']
  updatedTransfer: components['schemas']['Transfer']
}>

type MoveTransferToPlanningJourney = {
  backUrl: string
  historyQuery: string
  transfer: components['schemas']['Transfer'] & { label: 'scheduled transfer' | 'planned transfer' }
} & Partial<{
  requestedOn: string
  priority: CodedDescription
  result: components['schemas']['Transfer']
}>

type CreateTransferReportJourney = {
  backUrl: string
  historyQuery: string
} & Partial<{
  type: 'LINK' | 'PRINT'
  destination: CodedDescription[]
  linkId: string
}>
