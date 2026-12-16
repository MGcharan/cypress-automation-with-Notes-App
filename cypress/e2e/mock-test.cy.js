
describe('API MOCKING',()=>{
   it('SPY - watch GET comment', () => {

    // STEP 1: Watch setup — "GET comment call vandha catch pannu"
    cy.intercept('GET', '**/comments/*').as('getComment')

    // STEP 2: Page visit
    cy.visit('https://example.cypress.io/commands/network-requests')

    // STEP 3: "Get Comment" button click — IDHU API CALL TRIGGER PANNUM!
    cy.get('.network-btn').click()

    // STEP 4: API call complete aaga wait + check
    cy.wait('@getComment').then((interception) => {
      expect(interception.response.statusCode).to.equal(200)
      cy.log('Response: ' + JSON.stringify(interception.response.body))
    })
  })

   it('Mock - fake api',()=>{
    cy.intercept('GET','**/comments/*',{
        statusCode:200,
        body:{
           body:'FAKE API BY GIRI'
        },
        delay:5000

    }).as('FakeUser')

    cy.visit('https://example.cypress.io/commands/network-requests')
    cy.contains('Get Comment').click()
    cy.wait('@FakeUser')
    cy.get('.network-comment').should('contain','FAKE API BY GIRI')
   })

})