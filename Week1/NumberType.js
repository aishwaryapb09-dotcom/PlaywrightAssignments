function NumberType(num){
    if(num > 0){
        console.log("The Given Number is Positive")
    }else if(num < 0){
        console.log("The Given Number is Negative")
    }else{
        console.log("The Given Number is Neutral ")
    }
}

let num = 10;
NumberType(num);