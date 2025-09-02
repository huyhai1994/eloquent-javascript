/*
const hummus = function (factor) {
    const ingredient = function (amount, unit, name) {
        let ingredientAmount = amount * factor;
        unit += (ingredientAmount > 1) ? "s" : "";
        console.log(`${ingredientAmount} ${unit} ${name}`);
    };
    ingredient(1, "can", "chickpeas");
    ingredient(0.25, "cup", "tahini");
};

hummus(1)

*/
let greeting = "hello"
const outer = () => {
    let name = "Alice"
    return () => console.log(greeting + " " + name);
}

const fn = outer()
fn()

