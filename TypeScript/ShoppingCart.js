"use strict";
// Product-Klasse
class Product {
    name; // name from Products
    price; // price from Products
    constructor(name, price) {
        this.name = name; // assign name to this.name
        this.price = price; // assign price to this.price
    }
}
class ShoppingCart {
    products = []; // array of Products
    // add a product to the shopping cart
    addProduct(product) {
        this.products.push(product); // add product to products array
    }
    // calculate the total price of products in the shopping cart
    getTotalPrice() {
        let total = 0; // initialize total to 0
        for (let product of this.products) { // iterate over each product in products array
            total = total + product.price; // add product price to total
        }
        return total; // return the total price
    }
    // display the products in the shopping cart
    showProducts() {
        console.log("Products in the shopping cart:"); // log the header for products in the shopping cart
        for (let product of this.products) { // iterate over each product in products array
            console.log(product.name + " - " + product.price + " CHF."); // log the product name and price
        }
    }
}
// Test
let firstProduct = new Product("Laptop", 999); // create a new Product instance for Laptop with price 999
let secondProduct = new Product("Mouse", 25); // create a new Product instance for Mouse with price 25
let thirdProduct = new Product("Keyboard", 50); // create a new Product instance for Keyboard with price 50
let cart = new ShoppingCart(); // create a new ShoppingCart instance
cart.addProduct(firstProduct); // add Laptop product to the shopping cart
cart.addProduct(secondProduct); // add Mouse product to the shopping cart
cart.addProduct(thirdProduct); // add Keyboard product to the shopping cart
cart.showProducts(); // display the products in the shopping cart
console.log("Total price: " + cart.getTotalPrice() + " CHF."); // log the total price of products in the shopping cart
