class CartPage {
  cartItem = '.cart_item'
  cartTitle = '.title'
  checkoutBtn = '#checkout'
  removeBtn = '.cart_button'
  continueShoppingBtn = '#continue-shopping'

  verifyOnCartPage() {
    cy.get(this.cartTitle).should('have.text', 'Your Cart')
  }

  verifyItemInCart(itemName) {
    cy.contains(this.cartItem, itemName).should('be.visible')
  }

  verifyCartItemCount(count) {
    cy.get(this.cartItem).should('have.length', count)
  }

  removeItem(itemName) {
    cy.contains(this.cartItem, itemName).find('button').click()
  }

  clickCheckout() {
    cy.get(this.checkoutBtn).click()
  }

  clickContinueShopping() {
    cy.get(this.continueShoppingBtn).click()
  }
}

export default CartPage
