import Animal from "./animal.js";

export default class Bird extends Animal {
  constructor({ name, age, breed }) {
    super({ name, age, breed });
  }

  fly() {
    this.doAction({
      message: "The bird is flying high in the sky.",
      name: this.name,
      status: "Free and soaring.",
      actionType: "flying"
    });
  }

  scream() {
    this.doAction({
      message: "Screech! Screech!",
      name: this.name,
      status: "Alert and vocal.",
      actionType: "screaming"
    });
  }
}