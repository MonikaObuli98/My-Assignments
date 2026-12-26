

//let browserName ="chrome"; initializing the variable with the value
//creating first function for browserName
function launchBrowser(browserName) {
    if (browserName === "Chrome") {
        console.log("Launching Chrome browser ", browserName);
    }
    else {
        console.log("Launching other browser", browserName);
    }
}
// calling the function
launchBrowser("Chrome");
launchBrowser("safari");
// creating 2nd function for testType
function runTests(testType) {
    switch (testType) {
        case "buildTesting":
            console.log("Smoke Testing is used to do", testType);
            break;
        case "narrowTesting":
            console.log("Sanity Testing is used to do", testType);
            break;
        case "existingFunctionality":
            console.log("Regression testing is used to do", testType);
            break;
        default:
            console.log("Smoke Testing is used to do", testType);
            break;
    }
}
//calling the function
runTests("narrowTesting");//sanity testing
runTests("buildTesting");//smoke testing
runTests("existingFunctionality"); //expected: Regression testing
runTests("default");//smoke testing