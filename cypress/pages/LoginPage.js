class LoginPage{
    userInput='#user-name'
    passwordInput='#password'
    loginButton = '#login-button'
    errorMessage ='.error-message-container'

    enterUserName(username){
        cy.get(this.userInput).type(username)
    }

    enterPassword(password){
        cy.get(this.passwordInput).type(password)
    }
    clickLogin(){
        cy.get(this.loginButton).click()
    }
    login(username,password){
        this.enterUserName(username)
        this.enterPassword(password)
        this.clickLogin()
    }

    verifyError(){
        cy.get(this.errorMessage).should('be.visible')
    }

    // verifyErrorText(){
    //     cy,get(this.errorMessage).should('')
    // }

    
}

export default LoginPage

