import HmppsAuditClient, { AuditEvent } from '../data/hmppsAuditClient'

export enum Page {
  HOMEPAGE = 'HOMEPAGE',
  SEARCH_PRISONER = 'SEARCH_PRISONER',
  SCHEDULE_TRANSFER = 'SCHEDULE_TRANSFER',
  PLAN_TRANSFER = 'PLAN_TRANSFER',
  BULK_SCHEDULE_TRANSFERS = 'BULK_SCHEDULE_TRANSFERS',
  BULK_EDIT_TRANSFERS = 'BULK_EDIT_TRANSFERS',
  MANAGE_TRANSFER = 'MANAGE_TRANSFER',
  TRANSFER_REPORT = 'TRANSFER_REPORT',
  TRANSFER_SHARE_REPORT = 'TRANSFER_SHARE_REPORT',
  BROWSE_SCHEDULED_TRANSFERS = 'BROWSE_SCHEDULED_TRANSFERS',
  BROWSE_PLANNED_TRANSFERS = 'BROWSE_PLANNED_TRANSFERS',
  UPDATE_TRANSFER = 'UPDATE_TRANSFER',
  MOVE_TRANSFER_TO_PLANNING = 'MOVE_TRANSFER_TO_PLANNING',
  CREATE_TRANSFER_REPORT = 'CREATE_TRANSFER_REPORT',
  PRINT_TRANSFER_REPORT = 'PRINT_TRANSFER_REPORT',
  TRANSFER_HISTORY = 'TRANSFER_HISTORY',
}

export interface PageViewEventDetails {
  who: string
  subjectId?: string
  subjectType?: string
  correlationId?: string
  details?: object
}

export default class AuditService {
  constructor(private readonly hmppsAuditClient: HmppsAuditClient) {}

  async logAuditEvent(event: AuditEvent) {
    await this.hmppsAuditClient.sendMessage(event, false)
  }

  async logPageView(page: Page, eventDetails: PageViewEventDetails) {
    const event: AuditEvent = {
      ...eventDetails,
      what: `PAGE_VIEW_${page}`,
    }
    await this.hmppsAuditClient.sendMessage(event, false)
  }
}
