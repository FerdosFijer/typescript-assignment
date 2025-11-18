function formatValue(
  value: string | number | boolean
): string | number | boolean {
  if (typeof value == "string") {
    return value.toUpperCase();
  }
  if (typeof value == "number") {
    return value * 10;
  }
  if (typeof value == "boolean") {
    return !value;
  }
}

function getLength(value: string | any[]): number {
  if (typeof value === "string") {
    return value.length;
  }
  if (Array.isArray(value)) {
    return value.length;
  }
  return 0;
}

class Person {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}`;
  }
}
const person1 = new Person("John Doe", 30);
const person2 = new Person("Alice", 25);

type Item = {
  title: string;
  rating: number;
};
function filterByRating(items: Item[]): Item[] {
  return items.filter((item) => item.rating >= 4);
}
const books: Item[] = [
  { title: "Book A", rating: 4.5 },
  { title: "Book B", rating: 3.2 },
  { title: "Book C", rating: 5.0 },
];

type User = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};
const filterActiveUsers = (users: User[]): User[] => {
  return users.filter((user) => user.isActive);
};
const users: User[] = [
  { id: 1, name: "Rakib", email: "rakib@example.com", isActive: true },
  { id: 2, name: "Asha", email: "asha@example.com", isActive: false },
  { id: 3, name: "Rumi", email: "rumi@example.com", isActive: true },
];

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}
function printBookDetails(book: Book): void {
  const availability = book.isAvailable ? "Yes" : "No";
}
const myBook: Book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  publishedYear: 1925,
  isAvailable: true,
};
printBookDetails(myBook);

function getUniqueValues<T extends string | number>(
  array1: T[],
  array2: T[]
): T[] {
  const combinedArray: T[] = [...array1, ...array2];
  const uniqueArray: T[] = [];

  for (let i = 0; i < combinedArray.length; i++) {
    let isDuplicate = false;
    for (let j = 0; j < uniqueArray.length; j++) {
      if (combinedArray[i] === uniqueArray[j]) {
        isDuplicate = true;
        break;
      }
    }
    if (!isDuplicate) {
      uniqueArray.push(combinedArray[i]);
    }
  }
  return uniqueArray;
}
const array1 = [1, 2, 3, 4, 5];
const array2 = [3, 4, 5, 6, 7];

function calculateTotalPrice(products: { name: string; price: number; quantity: number; discount?: number }[]): number {
    if (products.length === 0) {
        return 0;
    }
    return products.map(product => {
            const basePrice = product.price * product.quantity;
            if (product.discount !== undefined) {
                const discountAmount = basePrice * (product.discount / 100);
                return basePrice - discountAmount;}
            return basePrice; })
        .reduce((total, current) => total + current, 0);
}
