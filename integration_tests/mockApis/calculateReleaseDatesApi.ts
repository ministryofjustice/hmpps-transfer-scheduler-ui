import type { SuperAgentRequest } from 'superagent'
import { stubFor, successStub } from './wiremock'

export const stubCalculateReleaseDatesPing = (httpStatus = 200): SuperAgentRequest =>
  stubFor({
    request: {
      method: 'GET',
      urlPattern: '/calculate-release-dates-api/health/ping',
    },
    response: {
      status: httpStatus,
      headers: { 'Content-Type': 'application/json;charset=UTF-8' },
      jsonBody: { status: httpStatus === 200 ? 'UP' : 'DOWN' },
    },
  })

export const stubGetLatestReleaseDatesCalculations = () =>
  successStub({
    method: 'GET',
    urlPattern: '/calculate-release-dates-api/calculation/([a-zA-Z0-9]*)/latest',
    response: { dates: [] },
  })
