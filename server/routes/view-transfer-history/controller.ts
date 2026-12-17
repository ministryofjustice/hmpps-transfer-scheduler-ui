import { Request, Response } from 'express'
import { HTTPError } from 'superagent'
import { ResQuerySchemaType } from './schema'
import { components } from '../../@types/transferSchedulerApi'
import { getApiUserErrorMessage } from '../../utils/utils'
import { setPaginationLocals } from '../../views/partials/simplePagination/utils'
import TransferSchedulerService from '../../services/apis/transferSchedulerService'

export class TransferHistoryController {
  constructor(private readonly transferSchedulerService: TransferSchedulerService) {}

  private DEFAULT_SORT = 'start,desc'

  GET = async (req: Request, res: Response) => {
    const resQuery = res.locals['query'] as ResQuerySchemaType

    let searchResponse: components['schemas']['TransferSearchResponse'] | undefined
    let results: components['schemas']['Transfer'][] = []

    try {
      if (resQuery.validated) {
        const requestBody: components['schemas']['PersonTransferSearchRequest'] = {
          sort: resQuery.validated.sort ?? this.DEFAULT_SORT,
          page: resQuery.validated.page || 1,
          size: resQuery.validated.size ?? 50,
        }

        if (resQuery.validated.reason) requestBody.reasonCodes = [resQuery.validated.reason]
        if (resQuery.validated.status?.length) {
          requestBody.statusCodes = resQuery.validated.status
        }

        searchResponse = await this.transferSchedulerService.searchTransferHistory(
          { res },
          req.middleware!.prisonerData!.prisonerNumber,
          requestBody,
        )
        results = searchResponse?.content ?? []
      }

      setPaginationLocals(
        res,
        resQuery?.validated?.size ?? 50,
        resQuery?.validated?.page ?? 1,
        searchResponse?.metadata?.totalElements ?? 0,
        results.length,
        `?page={page}&sort=${resQuery?.sort ?? this.DEFAULT_SORT}&${[
          `size=${resQuery?.validated?.size ?? 50}`,
          `reason=${resQuery?.reason ?? ''}`,
          // eslint-disable-next-line no-nested-ternary
          ...(Array.isArray(resQuery?.status)
            ? resQuery.status.map(itm => `status=${itm}`)
            : resQuery.status
              ? [`status=${resQuery.status}`]
              : []),
        ].join('&')}`,
      )
    } catch (error: unknown) {
      res.locals['validationErrors'] = { apiError: [getApiUserErrorMessage(error as HTTPError)] }
    }

    res.render('view-transfer-history/view', {
      showBreadcrumbs: true,
      reasons: await this.transferSchedulerService.getReferenceData({ res }, 'transfer-reason'),
      hasValidationError: !resQuery.validated,
      results,
      reason: resQuery.reason,
      status: resQuery.status,
      sort: resQuery?.sort ?? this.DEFAULT_SORT,
      size: resQuery?.validated?.size ?? 50,
    })
  }
}
