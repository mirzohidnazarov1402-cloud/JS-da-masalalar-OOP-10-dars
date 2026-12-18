// 1-masala

// class Animal {
//   constructor(name, species) {
//     this.name = name;
//     this.species = species;
//   }

//   speak() {
//     return `${this.name} ovoz chiqaryapti.`;
//   }
// }

// class Dog extends Animal {
//   constructor(name) {
//     super(name, "Dog");
//   }

//   speak() {
//     return `${this.name} (${this.species}): Vov-vov!`;
//   }
// }

// class Cat extends Animal {
//   constructor(name) {
//     super(name, "Cat");
//   }

//   speak() {
//     return `${this.name} (${this.species}): Miyov!`;
//   }
// }

// class Lion extends Animal {
//   constructor(name) {
//     super(name, "Lion");
//   }

//   speak() {
//     return `${this.name} (${this.species}): Roarrr!`;
//   }
// }

// const dog = new Dog("Rex");
// const cat = new Cat("Mosh");
// const lion = new Lion("Simba");
// console.log(dog.speak(), cat.speak(), lion.speak());




// 2-masala

// class Product {
//   constructor(name, price, category = "general") {
//     this.name = name;
//     this.price = price;
//     this.category = category;
//   }

//   static filterByMaxPrice(products, maxPrice) {
//     return products.filter(product => product.price <= maxPrice);
//   }

//   static filterByPriceRange(products, minPrice, maxPrice) {
//     return products.filter(
//       product => product.price >= minPrice && product.price <= maxPrice
//     );
//   }
// }

// const products = [
//   new Product("Keyboard", 45, "electronics"),
//   new Product("Mouse", 20, "electronics"),
//   new Product("Monitor", 220, "electronics")
// ];

// console.log(Product.filterByMaxPrice(products, 50));
// console.log(Product.filterByPriceRange(products, 30, 250));

// 3-masala

// class User {
//     #token = ""
//     constructor(username, password) {
//         this.username = username
//         this.password = password
//     }

//     login(username, password) {
//        if(this.username !== username) {
//         return "Username xato"
//        }

//        if(this.password !== password) {
//         return "Password xato"
//        }

//        const token = username + password
//        this.#token = token
//        return this.#token
//     }

//        logout() {
//         this.#token = null
//     }
// }

// let user = new User("ali12", "Nzohak!9904@")
// console.log(user.login("ali1", "Nzohak!9904@"));




// 4-masala

class Flight {
  constructor(flightNumber, departureTime, destination, totalSeats) {
    this.flightNumber = flightNumber;
    this.departureTime = departureTime;
    this.destination = destination;
    this.totalSeats = totalSeats;
    this.bookedSeats = 0;
  }

  bookSeat() {
    if (this.getAvailableSeats() <= 0) {
      return "Bo'sh joy qolmagan!";
    }
    this.bookedSeats += 1;
    return `Joy band qilindi. Qolgan joylar: ${this.getAvailableSeats()}`;
  }

  cancelSeat() {
    if (this.bookedSeats <= 0) {
      return "Bekor qilinadigan band joy yo'q!";
    }
    this.bookedSeats -= 1;
    return `Bron bekor qilindi. Qolgan joylar: ${this.getAvailableSeats()}`;
  }

  getAvailableSeats() {
    return this.totalSeats - this.bookedSeats;
  }
}

const flight = new Flight("HY-501", "2026-12-20 09:00", "Istanbul", 2);
console.log(flight.bookSeat());           
console.log(flight.getAvailableSeats());
console.log(flight.cancelSeat());                        



// 11-masala

// class Person {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }

//   greet() {
//     return `Salom, mening ismim ${this.name} va men ${this.age} yoshdaman.`;
//   }
// }

// // Misol:
// const person1 = new Person("Ali", 22);
// console.log(person1.greet());



// 12-masala

// class BankAccount {
//   constructor(balance = 0) {
//     this.balance = balance;
//   }

//   deposit(amount) {
//     if (amount > 0) {
//       this.balance += amount;
//       return `${amount} so'm qo'shildi. Joriy balans: ${this.balance}`;
//     }
//     return "Miqdor musbat bo'lishi kerak.";
//   }

//   withdraw(amount) {
//     if (amount <= 0) {
//       return "Miqdor musbat bo'lishi kerak.";
//     }
//     if (amount > this.balance) {
//       return "Balansda mablag' yetarli emas!";
//     }
//     this.balance -= amount;
//     return `${amount} so'm yechildi. Qolgan balans: ${this.balance}`;
//   }
// }

// const account = new BankAccount(1000);
// console.log(account.deposit(500));   
// console.log(account.withdraw(2000)); 
// console.log(account.withdraw(400)); 



// 13-masala

// class Rectangle {
//   constructor(width, height) {
//     this.width = width;
//     this.height = height;
//   }

//   area() {
//     return this.width * this.height;
//   }

//   perimeter() {
//     return 2 * (this.width + this.height);
//   }
// }

// const rect = new Rectangle(5, 10);
// console.log("Maydon:", rect.area());      
// console.log("Perimetr:", rect.perimeter()); 




// 14-masala

// class Student {
//   constructor(name, id, grades = []) {
//     this.name = name;
//     this.id = id;
//     this.grades = grades;
//   }

//   calculateAverage() {
//     if (this.grades.length === 0) return 0;
//     const sum = this.grades.reduce((acc, grade) => acc + grade, 0);
//     return sum / this.grades.length;
//   }
// }

// const student = new Student("Vali", 101, [4, 5, 5, 4, 5]);
// console.log(student.calculateAverage()); 




// 15-masala

// class Clock {
//   constructor() {
//     this.currentTime = new Date();
//     this.intervalId = setInterval(() => {
//       this.currentTime = new Date();
//     }, 1000);
//   }

//   displayTime() {
//     return this.currentTime.toLocaleTimeString();
//   }

//   stop() {
//     clearInterval(this.intervalId);
//   }
// }

// const clock = new Clock();
// console.log(clock.displayTime());



// 16-masala

// class Employee {
//   constructor(name, position, salary) {
//     this.name = name;
//     this.position = position;
//     this.salary = salary;
//   }

//   giveRaise(percentage) {
//     if (percentage > 0) {
//       this.salary += this.salary * (percentage / 100);
//     }
//     return `${this.name} ning yangi maoshi: ${this.salary}`;
//   }
// }

// const emp = new Employee("Sardor", "Frontend Developer", 1000);
// console.log(emp.giveRaise(15)); 

// 17-masala

// class Order {
//   constructor() {
//     this.items = [];
//   }

//   addItem(item, quantity) {
//     const existing = this.items.find(i => i.item.name === item.name);
//     if (existing) {
//       existing.quantity += quantity;
//     } else {
//       this.items.push({ item, quantity });
//     }
//   }

//   removeItem(itemName) {
//     this.items = this.items.filter(i => i.item.name !== itemName);
//   }

//   calculateTotal() {
//     return this.items.reduce(
//       (total, entry) => total + entry.item.price * entry.quantity,
//       0
//     );
//   }
// }

// const order = new Order();
// order.addItem({ name: "Olma", price: 10000 }, 2);
// order.addItem({ name: "Non", price: 4000 }, 3);
// console.log("Jami:", order.calculateTotal()); 
// order.removeItem("Non");
// console.log("Yangi jami:", order.calculateTotal()); 



// 18-masala

// class Calculator {
//   add(a, b) {
//     return a + b;
//   }

//   subtract(a, b) {
//     return a - b;
//   }

//   multiply(a, b) {
//     return a * b;
//   }

//   divide(a, b) {
//     if (b === 0) {
//       return "Nol bo'lish mumkin emas!";
//     }
//     return a / b;
//   }
// }

// const calc = new Calculator();
// console.log(calc.add(10, 5));      
// console.log(calc.subtract(10, 5)); 
// console.log(calc.multiply(10, 5)); 
// console.log(calc.divide(10, 0));  



// 19-masala

// class Stack {
//   constructor() {
//     this.items = [];
//   }

//   push(element) {
//     this.items.push(element);
//   }

//   pop() {
//     if (this.isEmpty()) {
//       return "Stack bo'sh!";
//     }
//     return this.items.pop();
//   }

//   isEmpty() {
//     return this.items.length === 0;
//   }
// }

// const stack = new Stack();
// stack.push(10);
// stack.push(20);
// console.log(stack.pop());   
// console.log(stack.isEmpty()); 
// console.log(stack.pop());     
// console.log(stack.isEmpty()); 




// 20-masala

// class Vehicle {
//   constructor(speed) {
//     this.speed = speed;
//   }
// }

// class Car extends Vehicle {
//   constructor(speed, fuel) {
//     super(speed);
//     this.fuel = fuel;
//   }
// }

// const myCar = new Car(120, 45);
// console.log(`Tezlik: ${myCar.speed} km/soat, Yoqilg'i: ${myCar.fuel} L`);