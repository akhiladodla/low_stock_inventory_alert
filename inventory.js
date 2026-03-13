function getLowStockItems(inventory, threshold) {
    const lowStock = inventory.filter(item => item.quantity <= threshold);
    lowStock.sort((a, b) => a.quantity - b.quantity);
    return lowStock.map(item => item.name);
}

const inventory = [
    { name: "Pump Seal", quantity: 3 },
    { name: "Bolt M12", quantity: 120 },
    { name: "Filter", quantity: 5 },
    { name: "Gasket", quantity: 1 }
];

console.log(getLowStockItems(inventory, 5));
//the main goal of the code is to print lessthen or equal to the threshold
//then it sorts into acsending order according to the stock available and print the low stock item
