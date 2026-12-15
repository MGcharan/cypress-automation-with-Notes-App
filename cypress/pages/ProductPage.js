class ProductPage{
    title='.title'
    inventoryItem='.inventory_item'
    cartBadge='.shopping_cart_badge'
    cartLink='.shopping_cart_link'

    verfiyProduct(){
        cy.get(this.title).should('have.text','Products')
    }

    itemCount(count){
        cy.get(this.inventoryItem).should('have.length',count)
    }
    addToCart(itemName){
        cy.contains(this.inventoryItem,itemName).find('button').click()
    }
   CartCount(count){
    cy.get(this.cartBadge).should('have.text',String(count))
   }
   goToCart(link){
    cy.get(this.cartLink).click()
   }

}

export default ProductPage