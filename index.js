console.log("Hello,World");
console.log(32)
console.log("the value of 32 is:", 32 + " hey")
console.log(5 > 3)
console.log(5 + 3)
console.log(`Hare Krishna
    This is Gurukulam STW`)
console.log('5' - '3')
console.log('5' + '3')
console.log('5' === 5)
console.log('5' == 5)
console.log(`This is a text, this is value of 2 + 3: ${2 + 3}`)
const name = "Gurukulam STW"
console.log('Hey', name, 'How Are You?')
let a = 5
let b = 3
console.log(a + b)
a = 10
console.log(a + b)
console.log(typeof a)
console.log(typeof name)
const arr = [1, 2, 3, 4, 5]
console.log(arr[1])
const input = prompt("Enter your name")
console.log("Your name is:", input)
console.log(typeof arr)
const obj={
    name:{
       first : "amit",
       last :"mondal",
    }, 
    age: 231,
    school:"XYZ School",
    isStudent: true
}
 // new comment
console.log(typeof obj == typeof arr)
const abc=null;
const xyz=undefined;
console.log(abc==xyz)
console.log(xyz)
console.log(obj.name)
console.log(obj.school)
// console.log(obj.school.name)
console.log('5'!=5)
console.log('5'!==5)
if(2>5){
    console.log("Mathematics is Wrong.")
}
else{
    console.log("This will print.")
    if(undefined){                           //null and undefined is also a false value.
        console.log("Will it print?")
    }
    const str=''
    if(str){                                 //Empty string will take a false value.
        console.log("Will it print?")
    }
    let confusion = 500*'abc'
    console.log(confusion)
    if(str|| confusion){
        console.log("Will it print?")
    }
}
const mark={
    math:90,
    phys:75,
    chem:85,
    practical:{
        phy:40
    }
}
let total=mark.math+mark.phys+mark.chem
total += (mark.practical+mark.practical.phy)|| 0
console.log(total)
console.log(5+parseInt('4a'))         //parseInt , parseFloat...
console.log((0.1+0.2).toFixed(2))
const newchar='Amit'
console.log(newchar.toLowerCase()=='amit')