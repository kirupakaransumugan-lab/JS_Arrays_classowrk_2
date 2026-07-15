// litterals
let fruits = [ 'apple', 'mango', 'orange' ]
// constructer
let students = new Array('John', 'Jane', 'Jack')
let last = students[students.length -1];

console.log(fruits [0]);
console.log(students [2]);
console.log("last:", last)
// changes array varibale
students[2]= "danny"

console.log(students[2])

// methods
students.pop()      //delete last item
console.log(students) 

students.push("kajan"); //add item to last
console.log(students)

fruits.unshift( "Starwnerry")  //addd wlemts to forst 
console.log(fruits)

fruits.shift() //delete first elemets in array
console.log(fruits)


//   add or delete item usinf index
students.splice(1,2)
console.log(students)

students.splice( 1,2 ,"kajan" , "divi")
console.log(students)


let scores=[ 80 , 50, 20,90,30,40]

    console.log(scores)

//   scores.splice(2,1) // remove 1 elemts
//   console.log(scores)

scores.splice( 2, 3) // remove 3 elemnts from 2
//  console.log(scores)slice


 let products = ["Laptop","Phone","Watch","TV","Keyboard","Mouse","Speaker"];

let featured = products.slice(0, 5);

console.log(featured);
// fill
 products.fill( "car",2,5)
      console.log(products)
// concat

    let all = students.concat(scores)

      console.log(all)


     