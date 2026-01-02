/*console.log("Hello, World!")
alert("hello world")
document.write("Hello, World!")*/

const pi=3.14;
console.log(typeof(pi))
console.log(pi)

var myName="Ananthu"

let profession="Student"

console.log("My name is "+myName+" and I am a "+profession)

console.log(5**2)

console.log(100+50)

let a=10
a+=5
console.log(a)

let flag1=true
let flag2=false

console.log(flag1 || flag2)
console.log(flag1 && flag2)
console.log(!flag2)
console.log(!flag1)

let c=10
let d="10"
console.log(c===d) //value and type comparison
console.log(c==d)  //value comparison only

let x=10
let y=20
if(x>y)
{
    console.log(`${x} is greater than ${y}`)
}
else if(x<y)
{
    console.log(`${y} is greater than ${x}`)
    
}
let time=new Date().getHours()

if(time<12)
{
    console.log("Good Morning")
}
else if(time>12 && time<17)
{
    console.log("Good Afternoon")
}
else
{
    console.log("Good Evening")
}




let Student={
    Name:"Ananthu",
    Age:21,
    Profession:"Student"
}

console.log(Student.Name)

let seasons=["Winter","Spring","Summer","Autumn","Monsoon"]
for(let i=0;i<seasons.length;i++)
{
    console.log(seasons[i])
}
let sum=0
/*function sumEven(n)
{
    let b=n
   for(let i=1;i<=b;i++)
   {
    if(i%2==0)
    {
        sum+=i
    }
   }
   

   return sum
}*/
let n=10
//let total=sumEven(n)
//console.log(`The sum of even numbers from 1 to ${n} is ${total}`)



function voteEligibility(age)
{
    if(age>=18)
    {
       return true;
    }
    else
    {
        return false;
    }
}

let eligible=voteEligibility(20)
if(eligible)
{
    console.log("You are eligible to vote")

}
else
{
    console.log("You are not eligible to vote")
}

const employees=[
    {name:"Ananthu",age:21},
    {name:"Akhil",age:22},
    {name:"Arun",age:23}
]

//forEach
let display=(val)=> console.log(val)

employees.forEach(display)


let numbers=[10,20,30,40,50]

function printnum(val)
{
    console.log(val+5)
}
numbers.forEach(printnum)

//arrow function

/*function add(a,b)
{
    return a+b
}*/

let add=(a,b)=>
{
    return a+b
}

//simplify arrow function

//let add=(a,b)=>a+b

console.log(add(5,10))


let sumEven=(n)=>
{
    let b=n
   for(let i=1;i<=b;i++)
   {
    if(i%2==0)
    {
        sum+=i
    }
   }
   
   return sum
}
 console.log(sumEven(10))


 let sumodd=(n)=>
{
    let sum=0
    for(let i=1;i<n;i++)
    {
        if(i%2!=0)
        {
            sum+=i;
        }
    }
    return sum;
}
console.log(sumodd(10))

const z=document.getElementsByClassName("classintro").innerHTML
document.getElementById("demo").innerHTML=z;

//const A=document.querySelector("demo1")
//A.textContent="Hello everyone!!!!!!!!!!!!!!!"

 displayDate=()=>
{
    document.getElementById("demo").innerHTML=Date()
}