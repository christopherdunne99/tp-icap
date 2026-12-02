/*
Implement a shopping cart in TypeScript.
The shopping cart should allow users to add items, remove items, apply discounts, and check out.
Each item should have a SKU, title, price, currency, and discount.
The shopping cart should be able to calculate the total price of the items in the cart,
taking into account any discounts applied.
The shoppingCart method should return a JSON string representation of the cart's contents,
including the total price.
Feel free to add any properties and methods you think are necessary to implement the shopping cart functionality.
*/

export class Item {
    sku: string;
    title: string;
    price: number;
    currency: string;
    quantity: number;
    constructor(sku: string, title: string, price: number, currency: string, quantity: number = 0, discount: number = 0) {
        this.sku = sku;
        this.title = title;
        this.price = price;
        this.quantity = quantity;
        this.currency = currency;
    }
}


export class ShoppingCart {
    private readonly items: Item[] = [];

    addItem(argument: Item): void {
        if(this.items.find(x => x === argument)) {
            argument.quantity += 1
            // argument.quantity += 1
        } else {
            this.items.push(argument)
        }
    }

    removeItem(argument: Item): void {
        let x: Item | undefined = this.items.find(test => test === argument)
        if (x) {
            this.items.splice(this.items.indexOf(x))
        }
    }

    applyDiscountToItem(argument?): void {

    }

    shoppingCartContents(): string {
        // [{}, {}, {}]

        for(let x = 0; x <= this.items.length; x++){
            console.log(JSON.stringify(this.items))
        }

        // return a string
        for(let x = 0; x <= this.items.length; x++){
            console.log(JSON.stringify(this.items))
        }
    }
}

let cart = new ShoppingCart()
let i = new Item("1234", "beans", 1.00, "GPB")
let beans = new Item("1234", "beans", 1.00, "GPB")
let a = new Item("1239", "sauce", 1.00, "GPB")
cart.addItem(i)
cart.addItem(beans)
cart.addItem(beans)
// cart.removeItem(i)
console.log("cart look slike: ", cart)