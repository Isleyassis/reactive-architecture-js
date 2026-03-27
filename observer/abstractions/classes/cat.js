import Animal from "./animal.js";

export default class Cat extends Animal {
  constructor({ name, age, breed }) {
    super({ name, age, breed });
  }

  hide() {
    this.doAction({
      message: "The cat is hiding under the bed.",
      name: this.name,
      status: "Scared and cautious.",
      actionType: "hiding"
    });
  }

  meow() {
    this.doAction({
      message: "Meow! Meow!",
      name: this.name,
      status: "Communicating with other cats.",
      actionType: "meow"
    });
  }
}