function factorial(num: number):any{

    let fact: number= 1

    for(let i=1;i<=num;i++){
        fact = fact*i
        
    }
    console.log(`Factorial number is $${fact}`);
}
factorial(5)