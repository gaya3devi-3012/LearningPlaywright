//String enum

enum environment{
    LOCAL = "Tests running on local environment",
    DEVELOPMENT = "Tests running on Devlopment environment",
    STAGING = "Tests running on staging environment",
    PRODUCTION = "Tests running on prod environment"
}

function runTests(environment:string):void {
    console.log(`Test is running on ${environment}`);
}
runTests(environment.STAGING)
runTests(environment.PRODUCTION)


//Number enum
enum testResults{
    PASS,
    FAIL,
    ERROR,
    WARNING
}

function testcase(testResults:number):void{
    console.log(`Test case is ${testResults}`);
    
}

testcase(testResults.PASS)
testcase(testResults.WARNING)