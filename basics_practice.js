console.log("hello world")

let a = 4
console.log('a =',a)

let b = 4.6677
console.log('b variable type is :',typeof(b))

let c = "test"
console.log('c variable type is :',typeof(c))


let scores = [1,2,3,4,5]

let disctionscores = scores.filter(score => score >2)

console.log(disctionscores)

let text = 'javascript'
text = 'java'
console.log(text)

let person = {
    firstName : 'John',
    lastName : 'Doe',
    age : 24,
    fullname : function()
    {
        console.log(this.firstName+' '+this.lastName)
    }
}

person.fullname()
console.log(person.firstName)

console.log(person['lastName'])

for(let key in person)
{
    console.log(person[key])
}


let expenses = [3,4,5,6,7]
let sum =0

let expensesSum = expenses.reduce((sum,expense) => expense+sum,0)

console.log(expensesSum)

var studentNames = ['john', 'doe', 'tim', 'dane']
console.log(studentNames)


studentNames.pop('dane')

console.log(studentNames)

studentNames.unshift('tony')

console.log(studentNames)

console.log(studentNames.sort())


var productPrices = [45, 89, 32.50, 65.99];
 
// Apply 10% discount
var discountedPrices = productPrices.map(price => price * 0.9);
 
// Products under $50
var affordableProducts = productPrices.filter(price => price < 50);
 
// Total cost of affordable products
var totalCost = affordableProducts.reduce((sum, price) => sum + price, 0);
 
console.log(discountedPrices);
console.log(affordableProducts);
console.log(totalCost);