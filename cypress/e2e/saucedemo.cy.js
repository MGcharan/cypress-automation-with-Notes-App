import LoginPage from "../pages/LoginPage"
import ProductPage from "../pages/ProductPage"



const loginPage = new LoginPage()
const productPage = new ProductPage()


describe('SauceDemo Login Tests', () => {
  let data
 before(()=>{
  cy.log('=== TEST STARTING===')
 })
 beforeEach(()=>{
  cy.fixture('users').then((user)=>{
    data=user
  })
  cy.visit('/')
 })

 afterEach(()=>{
  cy.log('---Test completed----')
 })

after(()=>{
  cy.log('---All Test fully complted---')
})

it('TC001 -should login with valid',()=>{
// cy.login(data.validUser.username,data.validUser.password)
// cy.get('.title').should('have.text','Products')

loginPage.login(data.validUser.username,data.validUser.password)
productPage.verfiyProduct()
productPage.itemCount(6)
})

it('TC002 - should login with invalid',()=>{
// cy.login(data.invalidUser.username,data.invalidUser.password)
//   cy.get('.error-message-container').should('be.visible')

loginPage.login(data.invalidUser.username,data.invalidUser.password)
loginPage.verifyError()

})


it('TC003-locked user',()=>{
  // cy.login(data.lockedUser.username,data.lockedUser.password)
  // cy.get('.error-message-container').should('be.visible')
  loginPage.login(data.lockedUser.username,data.lockedUser.password)
  loginPage.verifyError()
})

it('TC004- EDGE CASE',()=>{
  // cy.login(data.validUser.username,data.validUser.password)
  // cy.addToCart('Sauce Labs Onesie')
  // cy.ItemCount(1)
  //  cy.addToCart('Sauce Labs Bolt T-Shirt')
  // cy.ItemCount(2)

  // cy.get('.shopping_cart_link').click()
  // cy.get('.title').should('have.text','Your Cart')
  // cy.contains('Sauce Labs Onesie').should('be.visible')

  loginPage.login(data.validUser.username,data.validUser.password)
  productPage.addToCart('Sauce Labs Onesie')
  productPage.CartCount(1)
  productPage.addToCart('Sauce Labs Bolt T-Shirt')
  productPage.CartCount(2)
  productPage.goToCart()
})

})