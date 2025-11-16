class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }

  greet() {
    console.log(
      `Hello, ${this.name}! Default user registered by this email: ${this.email}`,
    );
  }
}

class Admin extends User {
  constructor(name, email, role) {
    super(name, email);
    this.role = role;
  }

  displayRole() {
    console.log(
      `Role of the user ${this.name}, that registered with email ${this.email}: ${this.role}`,
    );
  }
}

class BankAccount {
  #balance;

  constructor(initialBalance = 0) {
    this.#balance = initialBalance;
  }

  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
      console.log(`Deposit: ${amount}. New balance: ${this.#balance}`);
    } else {
      console.log("Sum of deposit need to be enough");
    }
  }

  withdraw(amount) {
    if (amount > 0 && amount <= this.#balance) {
      this.#balance -= amount;
      console.log(`Знято: ${amount}. Залишок: ${this.#balance}`);
    } else {
      console.log("Not enough money or incorrect amount");
    }
  }

  getBalance() {
    return this.#balance;
  }
}

const user = new User(
  "Oleksandra Dreamer",
  "olex.dreamer@fantasyworld.com",
);
user.greet();

const admin = new Admin(
  "Oleksandra",
  "admin.oleksandra@project.ua",
  "SuperAdmin",
);

admin.greet();
admin.displayRole();

const account = new BankAccount(1000);
account.deposit(500);
account.withdraw(300);
console.log(`Balance: ${account.getBalance()}`);
