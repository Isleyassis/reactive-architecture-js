import { Dog, Cat, Bird } from './abstractions/index.js';
import { DOG_ACTIONS } from './abstractions/constants/dog-mock.js';

// Dogs
const Thor = new Dog({ name: 'Thor', age: 3, breed: 'Golden Retriever' });
Thor.reactivity = function(action) {
  const maxRunning = action.actionType === DOG_ACTIONS.BARK && action.name.toLowerCase() === 'rex';
  if (maxRunning) this.onAlert();
};

const Max = new Dog({ name: 'Max', age: 5, breed: 'Labrador' });
Max.reactivity = function(action) {
  const maxRunning = action.actionType === DOG_ACTIONS.BARK && action.name.toLowerCase() === 'rex';
  if (maxRunning) this.onAlert();
};

const Rex = new Dog({ name: 'Rex', age: 2, breed: 'Bulldog' });

// Cats
const Mingal = new Cat({ name: 'Mingal', age: 4, breed: 'Siamese' });
Mingal.reactivity = function(action) {
  const thorBarking = action.actionType === DOG_ACTIONS.BARK && action.name.toLowerCase() === 'thor';
  if (thorBarking) this.hide();
};

// Birds
const ParrotLoro = new Bird({ name: 'Papagaio', age: 1, breed: 'Papagaio' });
ParrotLoro.reactivity = function(action) {
  const maxRunning = action.actionType === DOG_ACTIONS.RUN && action.name.toLowerCase() === 'max';
  if (maxRunning) this.scream();
};

// Observers
Thor.addObserver(Mingal);
Thor.bark();

console.log("------------------------------------------------------------------------------------")

Max.addObserver(ParrotLoro);
Max.run();

console.log("------------------------------------------------------------------------------------")

Rex.addObserver([Thor, Max]);
Rex.bark();
