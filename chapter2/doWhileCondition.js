function square(number) {
    return number * number;
}

const squareArrow = number => number * number;
const complexCalulation = (number1, number2, number3) => {
    if (number1 > number2) {
        return number1 + number2 * number3;
    } else {
        return number1 - number2 * number3;
    }
} // trong một hàm có thể có nhiều return
console.log(squareArrow(4));

// console.log(square(4)) // trả về giá trị tính toán bình phương của một số

function printOut(number) {
    //console.log(number);     // hàm nào mà không trả ra giá trị thì hàm đó sẽ có tác dụng phụ
}


// console.log(printOut(4));

// scope

function multiple2() {
    return x * 2;
}

function multiple3(someNumber) {
    let result = someNumber * 3;
    // result là biến cục bộ
    //console.log(someNumber)
    return result; // someNumber là biến cục bộ, biến chỉ tồn tại trong hàm hoặc là block-khối code
}

//console.log(multiple2());
//console.log(multiple3(3))

// camel case : camelCaseExample -> dễ đọc hơn so với
//              camelcaseexample -> khó đọc

let weather = "hot"
let number = 0;
if (weather === "hot") {
    let x = number + 1;
    console.log(x)
}

// arrow function: hàm mũi tên => cách viết function ngắn gọn
