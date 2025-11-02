//function defination
function myFuntionA(n){  // n is the formal argument/parameters
    //function body
    console.log('hello '+n+' how are you')
    return n;   
}

// Function calling
myFuntionA('anil Dollor') // anli dollar is actual argument/parameters


//eg 2

// function defination
let myFuntionB = (name)=>{
    //function body
    console.log('Hello '+name+' how are your')

}
//function calling
myFuntionB('nandan');



//spred/copy opertor
 
let a = ["anil","nandan","kiran"]
console.log(a)

//array.length
//object.member
console.log(a.length)

let b = [...a,"ritik","abhishek","avinash b","avinash c","shivakanya"]
console.log(b)

console.log(b.length);



//an arrow function expression is a  compact alternative to a  tradational

let x1 = ["an","arrow"]
let y = [...x1,"function"]
let z = [...y,"expressiom"]
let z2 =[...z,"is"]

var paragraph = '';
for(var i=0; i<z2.length; i++){
    console.log(z2[i]);
   // paragraph = paragraph + z2[i]+' '; //not optimized  
    paragraph += z2[i]+' ';  //optimized

}
console.log(paragraph)