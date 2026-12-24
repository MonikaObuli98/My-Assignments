

//let browserName ="chrome"; initializing the variable with the value//
//creating first function for browserName//
function launchBrowser(browserName) {
    if (browserName === "Chrome") {


        console.log("BrowserName is", browserName);

    }
    else {
        console.log("BrowserName is", browserName);

    }
}
// calling the function//
launchBrowser('chrome');
launchBrowser('safari');

// creating 2nd function for testType//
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

//calling the function//
runTests("narrowTesting");
runTests("buildTesting");
runTests("existingfunctionality");
runTests("default");