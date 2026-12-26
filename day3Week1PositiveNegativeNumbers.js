
//initialization and declaration of the variable
//let number = 5; 
// function of categorizing the number
function category(number) {
    if (number > 0) {
        console.log("Positive", number);

    }
    else if (number < 0) {
        console.log("Negative", number);

    }
    else {
        console.log("Zero", number);

    }
}
category(2);
category(-3);
category(0);
category(20);

