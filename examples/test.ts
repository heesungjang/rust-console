// Example TypeScript file for testing the Turbo Console Log extension

interface User {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
}

interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
}

class UserService {
    private users: User[] = [];
    
    constructor() {
        console.log('UserService initialized');
    }
    
    addUser(user: User): void {
        this.users.push(user);
        const userCount = this.users.length;
    }
    
    findUserById(id: number): User | undefined {
        const foundUser = this.users.find(user => user.id === id);
        return foundUser;
    }
    
    getActiveUsers(): User[] {
        const activeUsers = this.users.filter(user => user.isActive);
        return activeUsers;
    }
}

// Generic function
function processData<T>(data: T[], processor: (item: T) => T): T[] {
    const processedData = data.map(processor);
    return processedData;
}

// Async/await with types
async function fetchProducts(): Promise<Product[]> {
    try {
        const response = await fetch('/api/products');
        const products: Product[] = await response.json();
        return products;
    } catch (error) {
        console.error('Failed to fetch products:', error);
        throw error;
    }
}

// Union types
type Status = 'pending' | 'completed' | 'cancelled';

interface Order {
    id: number;
    status: Status;
    items: Product[];
    total: number;
}

// Type guards
function isUser(obj: any): obj is User {
    const result = obj && typeof obj.id === 'number' && typeof obj.name === 'string';
    return result;
}

// Enum
enum OrderStatus {
    PENDING = 'pending',
    PROCESSING = 'processing',
    SHIPPED = 'shipped',
    DELIVERED = 'delivered'
}

// Advanced destructuring with types
const processOrder = ({ id, status, items }: Order) => {
    const itemCount = items.length;
    const orderTotal = items.reduce((sum, item) => sum + item.price, 0);
    
    return {
        orderId: id,
        currentStatus: status,
        totalItems: itemCount,
        totalAmount: orderTotal
    };
};

export { User, Product, UserService, processData, fetchProducts, Order, OrderStatus };