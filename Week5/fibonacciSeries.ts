function fibonacci(n:number) {

    let num1:number = 0
    let num2:number = 1

    for(let i=0; i<=n ; i++){

        let num3 = num1 + num2
        num1 = num2
        num2 = num3
        console.log(`fibonacci: ${num1}`);
        
    }
  
}
fibonacci(10)
// fibonacci(20)