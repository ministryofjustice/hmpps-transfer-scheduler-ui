import * as govukFrontend from 'govuk-frontend'
import * as mojFrontend from '@ministryofjustice/frontend'
// @ts-expect-error no type for connectDps
import * as connectDps from '@ministryofjustice/hmpps-connect-dps-shared-items/dist/assets/js/all'
import Card from './card'
import { nodeListForEach } from './utils'
import { initPreventDoubleClickHyperlink } from './prevent-double-click-hyperlink'
import { AutoComplete } from './autocomplete'
import { initHmppsSortSelector } from './hmpps-sort-selector'
import { initPrintButton } from './print-button'
import { copyText } from './copy-button'
import { initAddAnotherForm } from './add-another-form-enhanced'

govukFrontend.initAll()
mojFrontend.initAll()
connectDps.initAll()

var $cards = document.querySelectorAll('.card--clickable')
nodeListForEach($cards, function ($card) {
  new Card($card)
})

const initAutoComplete = () => {
  var $autoCompleteElements = document.getElementsByName('autocompleteElements')
  nodeListForEach($autoCompleteElements, function ($autoCompleteElements) {
    new AutoComplete($autoCompleteElements)
  })
}

initPreventDoubleClickHyperlink()
initHmppsSortSelector()
initPrintButton()
copyText('#share-link','#copy-share-link', 'Share link copied', 'Copy')
initAddAnotherForm()
initAutoComplete()

// @ts-expect-error untyped window function
window.initAutoComplete = initAutoComplete
