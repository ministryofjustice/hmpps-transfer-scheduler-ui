import type { SuperAgentRequest } from 'superagent'
import { stubFor, successStub } from './wiremock'
import { components } from '../../server/@types/transferSchedulerApi'
import { testPrisonerDetails, testTransfer } from '../data/testData'

export const stubTransferSchedulerPing = (httpStatus = 200): SuperAgentRequest =>
  stubFor({
    request: {
      method: 'GET',
      urlPattern: '/transfer-scheduler-api/health/ping',
    },
    response: {
      status: httpStatus,
      headers: { 'Content-Type': 'application/json;charset=UTF-8' },
      jsonBody: { status: httpStatus === 200 ? 'UP' : 'DOWN' },
    },
  })

export const stubGetReasons = () =>
  successStub({
    method: 'GET',
    urlPattern: '/transfer-scheduler-api/reference-data/transfer-reason',
    response: {
      items: [
        {
          code: 'R1',
          description: 'Reason One',
        },
        {
          code: 'R2',
          description: 'Reason Two',
        },
      ],
    },
  })

export const stubGetLogistics = () =>
  successStub({
    method: 'GET',
    urlPattern: '/transfer-scheduler-api/reference-data/transfer-logistics',
    response: {
      items: [
        {
          code: 'L1',
          description: 'Logistics One',
        },
        {
          code: 'L2',
          description: 'Logistics Two',
        },
      ],
    },
  })

export const stubGetPriorities = () =>
  successStub({
    method: 'GET',
    urlPattern: '/transfer-scheduler-api/reference-data/transfer-priority',
    response: {
      items: [
        {
          code: '1',
          description: 'High',
        },
        {
          code: '2',
          description: 'Medium',
        },
        {
          code: '3',
          description: 'Low',
        },
      ],
    },
  })

export const stubGetCancellationReasons = () =>
  successStub({
    method: 'GET',
    urlPattern: '/transfer-scheduler-api/reference-data/transfer-cancellation-reason',
    response: {
      items: [
        { code: 'OIC', description: 'Offence in custody' },
        { code: 'ADMI', description: 'Administrative' },
        { code: 'TRANS', description: 'Insufficient transport' },
      ],
    },
  })

export const stubPostScheduledTransfer = (
  prisonNumber: string,
  result: components['schemas']['Transfer'] = testTransfer,
) =>
  successStub({
    method: 'POST',
    urlPattern: `/transfer-scheduler-api/transfers/${prisonNumber}`,
    response: result,
  })

export const stubSearchTransfers = (response: components['schemas']['TransferSearchResponse']) =>
  successStub({
    method: 'POST',
    urlPattern: '/transfer-scheduler-api/search/prisons/LEI/transfers',
    response,
  })

export const stubSearchTransfersByPerson = (
  response: components['schemas']['TransferSearchResponse'],
  prisonNumber: string,
) =>
  successStub({
    method: 'POST',
    urlPattern: `/transfer-scheduler-api/search/people/${prisonNumber}/transfers`,
    response,
  })

export const stubGetTransfer = (response: components['schemas']['Transfer'] = testTransfer) =>
  successStub({
    method: 'GET',
    urlPattern: `/transfer-scheduler-api/transfers/${response.id}`,
    response,
  })

export const stubGetTransferHistory = (transferId: string, response: components['schemas']['AuditHistory']) =>
  successStub({
    method: 'GET',
    urlPattern: `/transfer-scheduler-api/transfers/${transferId}/history`,
    response,
  })

export const stubPutTransfer = (
  transferId: string,
  response: components['schemas']['AuditHistory'] = {
    content: [
      {
        user: { username: 'USERNAME', name: 'User Name' },
        occurredAt: '2025-12-01T17:50:20.421301',
        domainEvents: ['person.transfer.scheduled'],
        changes: [{ propertyName: '', previous: '', change: '' }],
      },
    ],
  },
) =>
  successStub({
    method: 'PUT',
    urlPattern: `/transfer-scheduler-api/transfers/${transferId}`,
    response,
  })

export const stubGetTransferClashes = (clashes: components['schemas']['ClashResponse']['data'][0]['clashes'][0][]) =>
  successStub({
    method: 'POST',
    urlPattern: '/transfer-scheduler-api/search/people/clashes',
    response: {
      origin: { productId: '', name: '' },
      data: [{ personIdentifier: { type: 'PRISON_NUMBER', value: testPrisonerDetails.prisonerNumber }, clashes }],
    },
  })

export const stubPutBulkTransfers = (
  result: components['schemas']['BulkTransfersResponse'] = { transfers: [testTransfer] },
) =>
  successStub({
    method: 'PUT',
    urlPattern: '/transfer-scheduler-api/bulk/transfers',
    response: result,
  })

export const stubSearchTransferHistory = (
  prisonNumber: string,
  response: components['schemas']['TransferSearchResponse'],
) =>
  successStub({
    method: 'POST',
    urlPattern: `/transfer-scheduler-api/search/people/${prisonNumber}/transfers`,
    response,
  })
