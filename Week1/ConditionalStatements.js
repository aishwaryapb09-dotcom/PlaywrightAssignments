function launchBrowser(browsername){
     if(browsername == "Chrome"){
        console.log("The browserVersion is : ",browsername)
     }else{
        console.log("Other Broswer: ",browsername)
     }
}

function runTests(testType){
    switch(testType){
        case "smoke":
            console.log("The test type is Smoke");
            break;
        case "sanity":
            console.log("The test type is Sanity");
            break;
        case "regression":
            console.log("The test type is regression");
            break;
        default:
            console.log("the test type is unit");
    }  
}

let browsername = "Firefox"
const testType = "regression"

launchBrowser(browsername);
runTests(testType);