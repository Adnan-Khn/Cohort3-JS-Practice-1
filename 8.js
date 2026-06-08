//Create a function:calculateDiscount(price,percentage)

const prompt = require('prompt-sync')()
let price = prompt("Enter the price")
let percentage = prompt("Enter the percentage")

function calculateDiscount(price,percentage){
  return price - (price*percentage)/100
}

console.log(calculateDiscount(1000,10))