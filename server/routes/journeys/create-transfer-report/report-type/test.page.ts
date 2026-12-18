import { BaseTestPage } from '../../../../../integration_tests/pages/baseTestPage'

export class CreateReportTypePage extends BaseTestPage {
  async verifyContent() {
    return this.verify({
      pageUrl: /\/create-transfer-report\/report-type/,
      title: 'How will you share the transfer report - Create a transfer report - DPS',
      caption: 'Create a transfer report',
      heading: /How will you share the transfer report\?/,
      backUrl: /select-transfer/,
    })
  }

  linkRadio() {
    return this.radio('Share a DPS link with someone who has the destination prison in their caseload')
  }

  printRadio() {
    return this.radio('Share a printable report with someone without access to DPS (not recommended)')
  }
}
