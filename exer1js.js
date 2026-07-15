// task1  part1
    
 let fruits= ["Apple", "Banana", "Mango" ,"Orange"]

 console.log(fruits)

//  task2

   let students = ["Jhon","kajan","divi","ani","dilak"]
   let marks = [40, 50 , 60 , 70 , 80]
   let cities = [ "Jaffna", "Colombo","Mannar", "kandy","killinochi"]

   console.log('students:', students)
   console.log("marks:", marks)
   console.log("cities", cities)

// part2
//  task 3
       let animals = ["Dog", "Cat", "Rabbit", "Lion", "Tiger"];
        console.log(animals[0])
        console.log(animals[2])

        let last= animals[animals.length -1];

        console.log(last)

//part3
 //task4

 let colors = ["Red", "Blue", "Green", "Yellow"];

      colors[1] = "Purple";
      colors[3] = "Black";

// usig splice
    //  colors.splice(1, 1, "Purple");
    //  colors.splice(3, 1, "Black");

console.log(colors);


// paret4 task 5
 let students1 = ["Jhon","kajan","divi","ani","dilak", 'Harry']
        console.log(students1.length)

        console.log(students1[0])
            console.log(students1[5])

// part5 task 6


  let cart = ["Laptop", "Mouse"];
     
cart.push("Keyboard");
console.log(cart);

cart.push("Monitor");
console.log(cart);

cart.push("USB");
console.log(cart);


// part6
//    task7
   let foods = ["Rice","Pizza","Burger","Pasta","Ice Cream"];

   console.log(foods)
   foods.pop()
   foods.pop()

   console.log(foods)

// part7
    // task8
    
    
     let playlist = [];


     playlist.push("Pop","the one", "swag", "Im danger" , "Mube va")

     playlist.pop()

     console.log(playlist)

// patrt8
//   task 9
   let queue = ["John", "Sara", "David"];
   
   queue.unshift( "alex")
   queue.shift()
   console.log(queue)

// part9
    // task10
        let subjects = ["Maths","Science","ICT","English"];

        console.log("ICT:", subjects.includes("ICT"));
        console.log("History:", subjects.includes("History"));
        console.log("English:", subjects.includes("English"));

//  part10
// task11
            
let countries = ["Sri Lanka","India","Japan","Australia"];
    
    console.log( countries.indexOf("Japan"));
    console.log( countries.indexOf("India"));
    console.log( countries.indexOf("Nepal"));



// part11
//    task 12    
    let words = ["Welcome", "to", "JavaScript"];
                
          console.log(words.join(" "));
          console.log(words.join("-"));
          console.log(words.join(","));


// part12
//   task 13
               let numbers = [10,20,30,40,50];
            console.log(numbers)

            numbers.reverse();
             console.log(numbers)

// part13
//    task 14
    let names = ["John","Alex","Mary","Sara"];
          console.log(names)

          names.sort()
          console.log(names)

    let marks2 = [75,90,65,100,45];  
    
    
          console.log(marks2)
        marks2.sort()
        console.log(marks2)  

//  par1t4
// task 15
      let months = ["January","February","March","April","May","June"];
              let firstThree = months.slice(0, 3);
              let lastThree = months.slice(3);
              let middleTwo = months.slice(2, 4);

    console.log( months);
console.log( firstThree);
console.log( lastThree);
console.log( middleTwo);          

// part 15
// task 16

let fruits3 = ["Apple", "Banana", "Orange", "Mango"];

     console.log(fruits3)

     fruits.splice(1, 1);
     console.log( fruits3);

     fruits3.splice(1, 0, "Grapes");
     fruits3.unshift("Pineapple");
     console.log( fruits3);


//  part16
// task17


          let frontend = ["HTML", "CSS", "JavaScript"];
          let backend = ["Node.js", "Express"];

               let fullStack = frontend.concat(backend);

               console.log("Combined Array:", fullStack);