import { BaseTestPage } from '../../../../../integration_tests/pages/baseTestPage'

export class CreateReportDestinationPage extends BaseTestPage {
  async verifyContent(noJs: boolean = false) {
    return this.verify(
      {
        pageUrl: /\/create-transfer-report\/destination/,
        title: 'Enter a destination for this prisoner - Create a transfer report - DPS',
        caption: 'Create a transfer report',
        heading: /Enter a destination for (.+?)/,
        backUrl: /report-type/,
      },
      noJs,
    )
  }

  destinationInput(row: number) {
    return this.dropdown('Select a destination').nth(row)
  }
}
