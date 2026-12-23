import { ApiRequestContext } from '../data/customRestClient'
import NonAssociationsService from './apis/nonAssociationsService'
import PrisonerAlertsService from './apis/prisonerAlertsService'
import CaseNotesService from './apis/caseNotesService'
import CalculateReleaseDatesService from './apis/calculateReleaseDatesService'

export default class TransferReportAdditionalDetailsService {
  constructor(
    private readonly nonAssociationsService: NonAssociationsService,
    private readonly prisonerAlertsService: PrisonerAlertsService,
    private readonly caseNotesService: CaseNotesService,
    private readonly calculateReleaseDatesService: CalculateReleaseDatesService,
  ) {}

  async getDetails(context: ApiRequestContext, prisonNumber: string) {
    const [mappedNonAssociations, alerts, caseNotes, releaseDates] = await Promise.all([
      this.nonAssociationsService
        .getPrisonerNonAssociations(context, prisonNumber)
        .then(({ nonAssociations }) => nonAssociations.map(({ otherPrisonerDetails }) => otherPrisonerDetails)),
      this.prisonerAlertsService.getAlerts(context, prisonNumber),
      this.caseNotesService.getCaseNotes(context, prisonNumber),
      this.calculateReleaseDatesService.getLatestReleaseDates(context, prisonNumber).catch(e => {
        if (e.data?.status === 404) return { dates: [] } // return empty array if no calculations are found
        throw e
      }),
    ])

    return {
      nonAssociations: mappedNonAssociations,
      alerts,
      caseNotes,
      releaseDates,
    }
  }
}
