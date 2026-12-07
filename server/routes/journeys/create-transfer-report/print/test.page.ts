import { BaseTestPage } from '../../../../../integration_tests/pages/baseTestPage'

export class CreateReportPrintablePage extends BaseTestPage {
  async verifyContent() {
    return this.verify({
      pageUrl: /\/create-transfer-report\/print/,
      title: 'Transfer report - Create a transfer report - DPS',
      caption: 'Create a transfer report',
      heading: 'Transfer report',
      backUrl: /report-type/,
    })
  }
}
