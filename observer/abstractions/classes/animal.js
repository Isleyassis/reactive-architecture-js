export default class Animal {
  observers = []

  constructor({ name, age, breed }) {
    this.name = name;
    this.age = age;
    this.breed = breed;
  }

  getName() {
    const nameInfo = this.name ? `Your name is ${this.name}` : "Name information not available.";
    console.log(nameInfo);
    return nameInfo;
  }

  getAge() {
    const ageInfo = this.age ? `Your age is ${this.age}` : "Age information not available.";
    console.log(ageInfo);
    return ageInfo;
  }

  getBreed() {
    const breedInfo = this.breed ? `Your breed is ${this.breed}` : "Breed information not available.";
    console.log(breedInfo);
    return breedInfo;
  }

  onValidatedAction(action) {
    if (!action || typeof action !== 'object') return false
    if (action.message && action.status && action.actionType && action.name) return true
    return false
  }

  onLogAction = (action) => {
    console.log(`Executing: `, action);
  }

  doAction(action) {
    const validatedAction = this.onValidatedAction(action);
    
    if (validatedAction) {
      this.onLogAction(action);
      this.notifyObservers(action);
    } else {
      console.log(`Action validation failed`);
    }
  }

  notifyObservers(action) {
    this.observers.forEach(observer => {
      if (typeof observer.reactivity === 'function') {
        observer.reactivity(action);
      }
    });
  }

  addObserver(observer) {
    try {
      if (Array.isArray(observer)) {
        this.observers.push(...observer);
      } else {
        this.observers.push(observer);
      }
    } catch (error) {
      console.error("Observer not valid:", error);
    }
  }
}
