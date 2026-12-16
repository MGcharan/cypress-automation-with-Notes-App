import LoginPage from '../pages/LoginPage'
import ProductPage from '../pages/ProductPage'
import CartPage from '../pages/CartPage'
import CheckoutPage from '../pages/CheckoutPage'

const loginPage = new LoginPage()
const productPage = new ProductPage()
const cartPage = new CartPage()
const checkoutPage = new CheckoutPage()

describe('SauceDemo - Mini Project', () => {
  let data

  beforeEach(() => {
    cy.fixture('users').then((userData) => {
      data = userData
    })
    cy.visit('/')
  })

  // ========== LOGIN TESTS ==========
  describe('Login Tests', () => {

    it('TC001 - Valid login should show Products page', () => {
      loginPage.login(data.validUser.username, data.validUser.password)
      productPage.verfiyProduct()
      productPage.itemCount(6)
    })

    it('TC002 - Invalid login should show error', () => {
      loginPage.login(data.invalidUser.username, data.invalidUser.password)
      loginPage.verifyError()
    })

    it('TC003 - Locked user should show error', () => {
      loginPage.login(data.lockedUser.username, data.lockedUser.password)
      loginPage.verifyError()
    })

    it('TC004 - Empty username should show error', () => {
      loginPage.clickLogin()
      loginPage.verifyError()
    })

    it('TC005 - Empty password should show error', () => {
      loginPage.enterUserName('standard_user')
      loginPage.clickLogin()
      loginPage.verifyError()
    })
  })

  // ========== CART TESTS ==========
  describe('Cart Tests', () => {

    beforeEach(() => {
      loginPage.login(data.validUser.username, data.validUser.password)
    })

    it('TC006 - Add single item to cart', () => {
      productPage.addToCart('Sauce Labs Backpack')
      productPage.CartCount('1')
    })

    it('TC007 - Add multiple items to cart', () => {
      productPage.addToCart('Sauce Labs Backpack')
      productPage.CartCount('1')
      productPage.addToCart('Sauce Labs Onesie')
      productPage.CartCount('2')
    })

    it('TC008 - Verify cart page items', () => {
      productPage.addToCart('Sauce Labs Backpack')
      productPage.addToCart('Sauce Labs Bike Light')
      productPage.goToCart()
      cartPage.verifyOnCartPage()
      cartPage.verifyCartItemCount(2)
      cartPage.verifyItemInCart('Sauce Labs Backpack')
      cartPage.verifyItemInCart('Sauce Labs Bike Light')
    })

    it('TC009 - Remove item from cart', () => {
      productPage.addToCart('Sauce Labs Backpack')
      productPage.addToCart('Sauce Labs Onesie')
      productPage.goToCart()
      cartPage.verifyCartItemCount(2)
      cartPage.removeItem('Sauce Labs Backpack')
      cartPage.verifyCartItemCount(1)
    })

    it('TC010 - Continue shopping from cart', () => {
      productPage.addToCart('Sauce Labs Backpack')
      productPage.goToCart()
      cartPage.clickContinueShopping()
      productPage.verfiyProduct()
    })
  })

  // ========== CHECKOUT TESTS ==========
  describe('Checkout Tests', () => {

    beforeEach(() => {
      loginPage.login(data.validUser.username, data.validUser.password)
      productPage.addToCart('Sauce Labs Backpack')
      productPage.goToCart()
      cartPage.clickCheckout()
    })

    it('TC011 - Complete checkout successfully', () => {
      checkoutPage.verifyCheckoutStep('Checkout: Your Information')
      checkoutPage.fillDetails('Giri', 'Charan', '600001')
      checkoutPage.clickContinue()
      checkoutPage.verifyCheckoutStep('Checkout: Overview')
      checkoutPage.clickFinish()
      checkoutPage.verifyOrderComplete()
    })

    it('TC012 - Checkout with empty details should show error', () => {
      checkoutPage.clickContinue()
      checkoutPage.verifyError()
    })

    it('TC013 - Checkout with only first name should show error', () => {
      cy.get('#first-name').type('Giri')
      checkoutPage.clickContinue()
      checkoutPage.verifyError()
    })
  })

  // ========== API TESTS ==========
  describe('API Tests', () => {

    it('TC014 - GET all users from API', () => {
      cy.request('GET', 'https://jsonplaceholder.typicode.com/users')
        .then((response) => {
          expect(response.status).to.equal(200)
          expect(response.body).to.have.length(10)
          expect(response.body[0]).to.have.property('name')
        })
    })

    it('TC015 - POST create new record', () => {
      cy.request('POST', 'https://jsonplaceholder.typicode.com/posts', {
        title: 'Cypress Mini Project',
        body: 'Created by Giri Charan',
        userId: 1
      }).then((response) => {
        expect(response.status).to.equal(201)
        expect(response.body.title).to.equal('Cypress Mini Project')
        expect(response.body).to.have.property('id')
      })
    })
  })
})
