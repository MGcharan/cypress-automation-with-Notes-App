class CheckoutPage {
  firstName = '#first-name'
  lastName = '#last-name'
  postalCode = '#postal-code'
  continueBtn = '#continue'
  finishBtn = '#finish'
  cancelBtn = '#cancel'
  checkoutTitle = '.title'
  completeHeader = '.complete-header'
  errorMessage = '.error-message-container'
  summaryTotal = '.summary_total_label'

  fillDetails(first, last, zip) {
    cy.get(this.firstName).type(first)
    cy.get(this.lastName).type(last)
    cy.get(this.postalCode).type(zip)
  }

  clickContinue() {
    cy.get(this.continueBtn).click()
  }

  clickFinish() {
    cy.get(this.finishBtn).click()
  }

  verifyCheckoutStep(title) {
    cy.get(this.checkoutTitle).should('have.text', title)
  }

  verifyOrderComplete() {
    cy.get(this.completeHeader).should('have.text', 'Thank you for your order!')
  }

  verifyError() {
    cy.get(this.errorMessage).should('be.visible')
  }
}

export default CheckoutPage
