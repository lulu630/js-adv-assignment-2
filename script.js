const products = [
    { name: "Smartphone", price: 800, category: "electronics" },
    { name: "Headphones", price: 150, category: "electronics" },
    { name: "Coffee Maker", price: 100, category: "home appliances" },
    { name: "Blender", price: 250, category: "home appliances" },
    { name: "Laptop", price: 1200, category: "electronics" },
    { name: "T-shirt", price: 50, category: "clothing" },
    { name: "Sneakers", price: 300, category: "clothing" }
];


//filter products where price is less than 200: .filter()
const cheapProducts = products.filter(product => product.price <200)

//extract the product names: .map()
const productNames = products.map(product => product.name);

//extract product names within electronics category: .filter() + .map()
const electronicNames = products.filter(product => product.category === "electronics").map(product => product.name);

//find out if any of the products cost 1000 or more: .some()
const hasPriceyProducts = products.some(product => product.price >= 1000);

//find out total cost: .reduce()
const totalCost = products.reduce((acc, product) => acc + product.price, 0);


console.log(cheapProducts, productNames, electronicNames, hasPriceyProducts, totalCost);


