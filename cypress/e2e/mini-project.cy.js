
// import ETLoginPage from "../pages/ETLoginPage"

// const etLoginPage = new ETLoginPage()

describe('practice.expandtesting',()=>{
  let data
  let email
  let token
  let notesId

  before(()=>{
       email = `giri${Date.now()}@yopmail.com`
       cy.fixture('users').then((userData)=>{
        data=userData
         
    cy.visit('https://practice.expandtesting.com/notes/app/register')
     cy.get('input[data-testid="register-name"]').type(data.notesRegisterUser.name)
    cy.get('input[data-testid="register-email"]').type(email)
     cy.get('input[data-testid="register-password"]').type(data.notesRegisterUser.password)
     cy.get('input[data-testid="register-confirm-password"]').type(data.notesRegisterUser.password)
     cy.get('button[data-testid="register-submit"]').click()
     cy.contains('User account created successfully').should('be.visible')
   

    })
   

  })
  beforeEach(()=>{
    
    cy.fixture('users').then((userData)=>{
        data=userData
    })
  })

 

    it('TC001 - Register with existing email',()=>{
    cy.visit('https://practice.expandtesting.com/notes/app/register')
     cy.get('input[data-testid="register-name"]').type('Raguu')
     cy.get('input[data-testid="register-email"]').type(data.notesRegisterUser.email)
     cy.get('input[data-testid="register-password"]').type(data.notesRegisterUser.password)
     cy.get('input[data-testid="register-confirm-password"]').type(data.notesRegisterUser.password)
     cy.get('button[data-testid="register-submit"]').click()
     cy.get('.d-flex').should('include.text','An account already exists with the same email address')
  })

  it('TC002-Login with valid credentials',()=>{
     cy.visit('https://practice.expandtesting.com/notes/app/login')
     cy.get('input[data-testid="login-email"]').type(data.notesLogin.email)
     cy.get('input[data-testid="login-password"]').type(data.notesLogin.password)
     cy.get('button[data-testid="login-submit"]').click()
     cy.url().should('include','notes/app')

  })


    it('TC003a-Login with invalid email',()=>{
     cy.visit('https://practice.expandtesting.com/notes/app/login')
     cy.get('input[data-testid="login-email"]').type('ram@yopmail.com')
     cy.get('input[data-testid="login-password"]').type(data.notesLogin.password)
       cy.get('button[data-testid="login-submit"]').click()
     cy.contains('Incorrect email address or password').should('be.visible')

  })

  it('TC003b-Login with short password', () => {
  cy.visit('https://practice.expandtesting.com/notes/app/login')
  cy.get('input[data-testid="login-email"]').type(data.notesLogin.email)
  cy.get('input[data-testid="login-password"]').type('12345')
  cy.get('button[data-testid="login-submit"]').click()
  cy.contains('Password should be between 6 and 30 characters').should('be.visible')
})

   it('TC003c-Login with invalid password',()=>{
     cy.visit('https://practice.expandtesting.com/notes/app/login')
     cy.get('input[data-testid="login-email"]').type(data.notesLogin.email)
     cy.get('input[data-testid="login-password"]').type('WrongPass123')
       cy.get('button[data-testid="login-submit"]').click()
    cy.contains('Incorrect email address or password').should('be.visible')

  })

  it('TC004-create a new note',()=>{
    cy.visit('https://practice.expandtesting.com/notes/app/login')
      cy.get('input[data-testid="login-email"]').type(email)
      cy.get('input[data-testid="login-password"]').type(data.notesRegisterUser.password)
      cy.get('button[data-testid="login-submit"]').click()


      cy.get('button[data-testid="add-new-note"]').click()
      cy.contains('Add new note').should('be.visible')
      cy.get('[data-testid="note-category"]').select('Work')
      cy.get('input[data-testid="note-title"]').type('Today cypress mini project complete')
      cy.get('[data-testid="note-description"]').type('Today cypress mini project want to complete and push to github so that only it goes to live site ')
      cy.get('button[data-testid="note-submit"]').click()
      cy.url().should('include','notes/app')
      cy.contains('Work').click()
      cy.contains('Today cypress mini project complete').should('be.visible')
  })

it('TC005-Edit a note',()=>{
     cy.visit('https://practice.expandtesting.com/notes/app/login')
  cy.get('input[data-testid="login-email"]').type(email)                    // ← email variable
  cy.get('input[data-testid="login-password"]').type(data.notesRegisterUser.password)  // ← same user password
  cy.get('button[data-testid="login-submit"]').click()
  cy.url().should('include','notes/app')
  cy.contains('Work').click()
  cy.contains('cypress mini project complete').should('be.visible')
  cy.get('[data-testid="note-edit"]').click()
 cy.get('input[data-testid="note-title"]').clear().type('mini project of notes app')
   cy.contains('Save').click()
  cy.contains('mini project of notes app').should('be.visible') 
      
})

it('TC006- View a note',()=>{
   cy.visit('https://practice.expandtesting.com/notes/app/login')
  cy.get('input[data-testid="login-email"]').type(email)                    // ← email variable
  cy.get('input[data-testid="login-password"]').type(data.notesRegisterUser.password)  // ← same user password
  cy.get('button[data-testid="login-submit"]').click()
  cy.url().should('include','notes/app')
  cy.contains('Work').click()
    cy.contains('mini project of notes app').should('be.visible') 
   cy.get('[data-testid="note-view"]').click()
    cy.contains('mini project of notes app').should('be.visible') 
    cy.get('[data-testid="toggle-note-switch"]').check()
    cy.get('[data-testid="toggle-note-switch"]').should('be.checked')

})

it('TC007 - Delete a note', () => {
cy.visit('https://practice.expandtesting.com/notes/app/login')
  cy.get('input[data-testid="login-email"]').type(email)                    // ← email variable
  cy.get('input[data-testid="login-password"]').type(data.notesRegisterUser.password)  // ← same user password
  cy.get('button[data-testid="login-submit"]').click()
  cy.url().should('include','notes/app')
  cy.contains('Work').click()
  cy.contains('mini project of notes app').should('be.visible') 
  cy.get('[data-testid="note-delete"]').click()
  cy.contains('Delete note?').should('be.visible')  
  cy.get('[data-testid="note-delete-confirm"]').click()

})

it('TC008a- Api Login notes',()=>{
  cy.request('POST','https://practice.expandtesting.com/notes/api/users/login',{
    email:email,
    password:data.notesRegisterUser.password
  }).then((res)=>{
   expect(res.body.status).to.eq(200)
   expect(res.body.message).to.equal('Login successful')
     token = res.body.data.token

    // cy.request({
    //   method:'POST',
    //   url:'https://practice.expandtesting.com/notes/api/notes',
    //   headers:{'x-auth-token':token},
    //   body:{
    //     title:'API Test Note',
    //     description:'Created via Api',
    //     category:'Work'
    //   }
    // }).then((res)=>{
    //   expect(res.body.status).to.equal(200)
    //   expect(res.body.data.title).to.equal('API Test Note')
    // })
  })

})

it('TC008b-Api create notes',()=>{
  cy.request({
    method:'POST',
    url:'https://practice.expandtesting.com/notes/api/notes',
    headers:{'x-auth-token':token},
    body:{
      title:'API notes',
      description:'API Test for notes',
      category:'Work'
    }

  }).then((res)=>{
    notesId=res.body.data.id
    expect(res.body.data.title).to.equal('API notes')
  })
})

it('TC008c-Api GET notes',()=>{
  cy.request({
    method:'GET',
    url:'https://practice.expandtesting.com/notes/api/notes',
    headers:{'x-auth-token':token},
    // body:{
    //   title:'API notes',
    //   description:'API Test for notes',
    //   category:'Work'
    // }

  }).then((res)=>{
    expect(res.body.status).to.equal(200)
  })
})

it('TC008d-Api PUT notes',()=>{
  cy.request({
    method:'PUT',
    url:`https://practice.expandtesting.com/notes/api/notes/${notesId}`,
    headers:{'x-auth-token':token},
    body:{
      title:'Updated Api for cypress',
      description:'API Test for notes to be there ',
      category: 'Work' ,
      completed: false                             
    }

  }).then((res)=>{
    expect(res.body.data.title).to.equal('Updated Api for cypress')
  })
})


it('TC008e-Api DELETE notes',()=>{
  cy.request({
    method:'DELETE',
    url:`https://practice.expandtesting.com/notes/api/notes/${notesId}`,
    headers:{'x-auth-token':token},
    // body:{
    //   title:'API notes',
    //   description:'API Test for notes',
    //   category:'Work'
    // }

  }).then((res)=>{
    expect(res.body.status).to.equal(200)
  })
})

it('TC009 - API mock ',()=>{
  cy.intercept('GET','**/notes/api/notes',{
    statusCode:200,
    body:{
      success:true,
      status:200,
      messsage:'Notes successfully retrieved',
      data:[
        {
           title:'Mock Note',
          description: 'This is a fake note from intercept',
          category: 'Work',
          completed: false
        }
      ]
    }
  }).as('mockusers')

   cy.visit('https://practice.expandtesting.com/notes/app/login')
  cy.get('input[data-testid="login-email"]').type(email)
  cy.get('input[data-testid="login-password"]').type(data.notesRegisterUser.password)
  cy.get('button[data-testid="login-submit"]').click()

  cy.wait('@mockusers')
  cy.contains('Mock Note').should('be.visible')

})

after(()=>{
  cy.request('POST','https://practice.expandtesting.com/notes/api/users/login',{
    email:email,
    password:data.notesRegisterUser.password
}).then((res)=>{
  cy.request({
    method:'DELETE',
    url:'https://practice.expandtesting.com/notes/api/users/delete-account',
    headers:{"x-auth-token":res.body.data.token}
  })
})
})




})