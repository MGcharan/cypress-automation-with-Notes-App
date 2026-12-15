describe('Api testing', () => {
    it('GET Method',()=>{
        cy.request({
            method:'GET',
            url:'https://jsonplaceholder.typicode.com/users',
            qs:{
                _limit:3,
                _page:1
            }
        })
        .then((response)=>{
            expect(response.status).to.equal(200)
            expect(response.body).to.have.length(3)
            expect(response.body[0].name).to.equal('Leanne Graham')
            console.log(response.body)
        })
    })


    // fetching single user

    it('GET-single user',()=>{
        cy.request('GET','https://jsonplaceholder.typicode.com/users/10')
        .then((response)=>{
            expect(response.status).to.equal(200)
            // expect(response.body).to.have.length(1)
            expect(response.body.name).to.equal('Clementina DuBuque')
            expect(response.body.email).to.equal('Rey.Padberg@karina.biz')
            expect(response.body).to.have.property('phone')
        })
    })


    it('POST-create',()=>{
        cy.request('POST','https://jsonplaceholder.typicode.com/users',{
              title: 'Giri Test Post',
      body: 'This is my first API test',
      userId: 1
        }).then((response)=>{
            expect(response.status).to.equal(201)
            expect(response.body.title).to.equal('Giri Test Post')
            expect(response.body).to.have.property('id')
        })
    })

    it('PUT-DESCRIBE',()=>{
        cy.request('PUT','https://jsonplaceholder.typicode.com/users/1',{
             title: 'Updated Title',
      body: 'Updated body content',
      userId: 1
        }).then((response)=>{
            expect(response.status).to.equal(200)
            expect(response.body.title).to.equal('Updated Title')
        })
    })

    it('DELETE - THE ITEM',()=>{
        cy.request('DELETE','https://jsonplaceholder.typicode.com/users/2')
        .then((response)=>{
            expect(response.status).to.equal(200)
        })
    })
});
