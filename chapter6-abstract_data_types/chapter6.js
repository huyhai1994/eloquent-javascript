// Methods


let finder = {
    find(array) {
        return array.some(v => v === this.value);
    }, value: 5
}
console.log(finder.find([4, 5]))

/*Object.prototype()*/
let empty = {greet: "hello"}
console.log(empty.toString());
console.log(typeof empty);
console.log(JSON.stringify(empty));
console.log(typeof empty);
console.log(Object.prototype.toString.call({}));
console.log(Object.prototype === Object.getPrototypeOf({}));

console.log(Object.getPrototypeOf(Math.max) === Function.prototype);

let protoRabbit = {
    speak(line) {
        console.log(`The ${this.type} rabbit says ${line}`)
    }
}
let blackRabbit = Object.create(protoRabbit);
blackRabbit.type = "black";
blackRabbit.speak("heloo....")

console.log(Object.getPrototypeOf(blackRabbit))


// Private properties

class SecretiveObject {
    #getSecret() {
        return "I ate all the plums";
    }

    iterrograte() {
        let shallISayIt = this.#getSecret();
        return "never";
    }
}

console.log(Array.prototype.toString);
console.log(Object.prototype.toString);

console.log([1, 2].toString())
console.log([1, 2].join(","))


class Rabbit {
    constructor(type) {
        this.type = type;
    }

    speak(line) {
        console.log(`The ${this.type} rabbit says ${line}`)
    }
}

class RabbitFactory {
    static createRabbit(type) {
        return new Rabbit(type);
    }
}

const whiteRabbit = RabbitFactory.createRabbit("white");
whiteRabbit.speak("heelo")