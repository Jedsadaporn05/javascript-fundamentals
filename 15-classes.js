// OOP (object-oriented programming): organizes code into objects with data and methods
// Four main ideas: inheritance, polymorphism, encapsulation, abstraction

// Class: a template for many similar objects, the modern way to write a constructor function
// constructor: runs when an object is created with new
class Car {
  constructor(make, model) {
    this.make = make;
    this.model = model;
  }

  // Method: no function keyword, shared by every object
  displayInfo() {
    console.log(`${this.make} ${this.model}`);
  }
}
const car1 = new Car("Honda", "Civic");
const car2 = new Car("Toyota", "Camry");
car1.displayInfo();
car2.displayInfo();

// Inheritance: a child class gets the properties and methods of its parent
// extends: makes a class the child of another class
// super: calls the constructor of the parent, must come before this
class ElectricCar extends Car {
  constructor(make, model, battery) {
    super(make, model);
    this.battery = battery;
  }

  charge() {
    console.log(`${this.model} is charging, ${this.battery} kWh`);
  }

  // Override: replaces the parent method, super.method() calls the original
  displayInfo() {
    super.displayInfo();
    console.log("This is an electric car");
  }
}
const car3 = new ElectricCar("Tesla", "Model 3", 60);
car3.displayInfo();
car3.charge();

// Polymorphism: the same method name works differently in each class
for (const car of [car1, car3]) {
  car.displayInfo();
}

// instanceof: checks which class an object was created from
console.log(car3 instanceof ElectricCar);
console.log(car3 instanceof Car);
console.log(car1 instanceof ElectricCar);

// Encapsulation: hides data inside the class, it can only be changed through methods
// Private field: # makes a property that only the class can use
// Abstraction: use deposit() without knowing how the balance is stored
class BankAccount {
  #balance = 0;

  deposit(amount) {
    if (amount <= 0) {
      throw new Error("Amount must be more than 0");
    }
    this.#balance += amount;
  }

  getBalance() {
    return this.#balance;
  }
}
const account = new BankAccount();
account.deposit(500);
console.log(account.getBalance());
// console.log(account.#balance); SyntaxError: private field must be declared in an enclosing class

// Static method: called on the class, not on an object
class Temperature {
  static toFahrenheit(celsius) {
    return celsius * 1.8 + 32;
  }
}
console.log(Temperature.toFahrenheit(30));
