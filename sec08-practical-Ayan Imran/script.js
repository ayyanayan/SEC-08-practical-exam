let studentName = "Ali";
let marks = 72;

console.log(`Name: ${studentName} Marks: ${marks}`)


let marks2 = 50

if (marks2 >= 80) {
    console.log("A")
}
else if (marks2 >= 60) {
    console.log("B")
}
else if (marks2 >= 50) {
    console.log("C")
}

else{
    console.log("Fail")
}
let y = 10
for (let i = 1; i <= y; i++) {
    console.log(i)
}

function sum(a, b) {
    return a + b
}
console.log(sum(5, 10))


const items = [
    { name :"Pen", price : 30},
    { name :"Notebook", price : 120},
    { name :"Bag", price : 500}
];


for (let i = 0; i < items.length; i++) {
    const element = items[i];
    console.log(element.name+ " - "+ " Rs " +element.price)
}

function getTotal(items) {
    if (items >= 500){
        console.log(" You get a free gift!")
    }

    else{}

    let studentDetail = [
        {studentname2: "ali"},
        {studentage: "ali"},
        {studentname2: "ali"}

    ]
}
getTotal()
