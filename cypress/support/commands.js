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


Cypress.Commands.add('notesLogin',(email,password)=>{
    cy.visit("https://practice.expandtesting.com/notes/app/login")
    cy.get('input[data-testid = "login-email"]').type(email)
    cy.get('input[data-testid="login-password"]').type(password)
    cy.get('button[data-testid="login-submit"]').click()
})