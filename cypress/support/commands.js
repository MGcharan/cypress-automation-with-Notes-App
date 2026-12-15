Cypress.Commands.add('login',(username,password)=>{
    cy.get('#user-name').type(username,{delay:200})
    cy.get('#password').type(password)
    cy.get('#login-button').click()
})

Cypress.Commands.add('addToCart',(itemName)=>{
    cy.contains('.inventory_item',itemName).find('button').click()
})

Cypress.Commands.add('ItemCount',(count)=>{
    cy.get('.shopping_cart_badge').should('have.text',String(count))
})