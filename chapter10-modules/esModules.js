import {dayName} from "./dayName.js"


let now = new Date();
console.log(now.getDay())
console.log(`Today is ${dayName(now.getDay())}`)