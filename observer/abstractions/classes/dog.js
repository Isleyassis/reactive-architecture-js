import Animal from "./animal.js";
import { DOG_ACTIONS } from "../constants/dog-mock.js";

export default class Dog extends Animal {
  constructor({ name, age, breed }) {
    super({ name, age, breed });
  }

  bark() {
    this.doAction( {
      message: "Woof! Woof!",
      name: this.name,
      status: "Happy and excited to play!",
      actionType: DOG_ACTIONS.BARK
    });
  }

  run() {
    this.doAction({
      message: "Running around the yard!",
      name: this.name,
      status: "Energetic and full of life!",
      actionType: DOG_ACTIONS.RUN
    });
  }

  sleep() {
    this.doAction({
      message: "Zzz... Sleeping soundly.",
      name: this.name,
      status: "Relaxed and peaceful.",
      actionType: DOG_ACTIONS.SLEEP
    });
  }

  onAlert() {
    this.doAction({
      message: "Alert! Something is happening!",
      name: this.name,
      status: "Alert and attentive.",
      actionType: DOG_ACTIONS.ALERT
    });
  }
}