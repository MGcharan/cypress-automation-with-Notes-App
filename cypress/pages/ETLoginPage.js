class ETLoginPage{
    userInput='#username'
    passwordInput='#password'
    loginbtn='#submit-login'
    webUrl='https://practice.expandtesting.com/login'

    enterUserInp(username){
        cy.get(this.userInput).type(username)
    }
    enterUserPass(password){
        cy.get(this.passwordInput).type(password)
    }
    clickLogin(){
        cy.get(this.loginbtn).click()
    }
    securePage(){
         cy.url().should('include','/secure')
    }
    visitPage(){
        cy.visit(this.webUrl)
    }

    verifyError(message){
   cy.get('#flash').should('include.text',message)
    }

    login(username,password){
        this.enterUserInp(username)
        this.enterUserPass(password)
        this.clickLogin()
    }
}
export default ETLoginPage