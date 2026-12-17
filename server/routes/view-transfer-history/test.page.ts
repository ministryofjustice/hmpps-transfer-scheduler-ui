import { BaseTestPage } from '../../../integration_tests/pages/baseTestPage'

export class TransferHistoryPage extends BaseTestPage {
  async verifyContent() {
    return this.verify({
      pageUrl: /\/view-transfer-history\/(\w|-)+/,
      title: 'Transfer history - View a prisoners transfer history - DPS',
      caption: 'View a prisoners transfer history',
      heading: /.+ transfer history/,
    })
  }

  reasonInput() {
    return this.dropdown('Reason')
  }
}
