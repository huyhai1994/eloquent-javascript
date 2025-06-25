// use strict

const isDateValid = (val) => {
    try {
       return  !Number.isNaN(new Date(val).valueOf())
    } catch (err) {
        console.error(err);
    }
}

console.log(isDateValid( 1994))

