// Example JavaScript file for testing the Turbo Console Log extension

const userName = 'John Doe';
const userAge = 30;
const userProfile = {
    name: userName, 
    age: userAge,
    email: 'john@example.com'
};

function calculateTotal(items) {
    const total = items.reduce((sum, item) => sum + item.price, 0);
    return total;
}

// Test async function
async function fetchUserData(userId) {
    const response = await fetch(`/api/users/${userId}`);
    const userData = await response.json();
    return userData;
}

// Test class
class ShoppingCart {
    constructor() {
        this.items = [];
        this.total = 0;
    }
    
    addItem(item) {
        this.items.push(item);
        this.calculateTotal();
    }
    
    calculateTotal() {
        this.total = this.items.reduce((sum, item) => sum + item.price, 0);
    }
}

// Test destructuring
const { name, email } = userProfile;
const [firstItem, secondItem] = ['apple', 'banana'];

// Test arrow functions
const processItems = (items) => items.map(item => item.toUpperCase());

export { userName, calculateTotal, ShoppingCart };