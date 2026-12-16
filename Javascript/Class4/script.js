// Objects:

    // key: value -->properties

    // let student1 = {
    //     name: "Raj",
    //     age: 23,
    //     dept: "IT",
    //     mobile: 9876543111,
    //     isMarried: true,
    //     address: {
    //         dno: 2,
    //         street: "XYZ",
    //         landmark: "watertank"
    //     },
    //     favColor: ["red", "black", "blue"]
    // }

    // console.log(student1);
    // console.log(student1["name"]);

    // console.log(student1.name);
    // console.log(student1.age);
    // console.log(student1.address.street);
    // console.log(student1.favColor[0]);

    // student1.name = "Rajkumar"
    // student1.age = 25
    // student1.email = "raj@gmail.com"
    // console.log(student1);

// Object Destructuring:

    // let student1 = {
    //     name: "Raj",
    //     age: 23,
    //     dept: "IT",
    //     mobile: 9876543111
    // }

    // const {name, age} = student1

    // console.log(name);
    // console.log(age)
    
// Control Statements:

    // 1. Conditional Stmts
            // if

                // let age = 16

                // if(age > 18){
                //     console.log("Eligible for voting");
                // }

            // if else

                // let age = 16;

                // if (age > 18) {
                //     console.log("Eligible for voting");
                // }else{
                //     console.log("Not Eligible");
                // }

            // if else if

                // let age = 18;

                // if (age > 18) {
                //     console.log("Eligible for voting");
                // } else if(age == 18){
                //     console.log("Partially Eligible");
                // } else {
                //     console.log("Not Eligible");
                // }

        // switch case

            // let day = 3

            // switch (day) {
            //     case "Monday":
            //         console.log("It's a Monday");
            //         break;
            //     case 2:
            //         console.log("It's a Tuesday");
            //         break;
            //     case 3:
            //         console.log("It's a Wednesday");
            //         break;
            //     case 4:
            //         console.log("It's a Thursday");
            //         break;
            //     case 5:
            //         console.log("It's a Friday");
            //         break;
            //     case 6:
            //         console.log("It's a Saturday");
            //         break;
            //     default:
            //         console.log("Happy weekend");              
            // }             

    // 2. Looping stmts
            // for loop

                // for(let i = 1; i <= 10; i++){
                //     console.log(i);
                // }

                // for(let i = 10; i >= 1; i--){
                //     console.log(i);
                // }
        
            // while loop

                // let i = 1;

                // while (i <= 10) {
                //     console.log(i);
                //     i++;
                // }

            // do while loop

                // let i = 1;

                // do {
                //   console.log(i);
                //   i++;
                // } while (i <= 10);            

    // 3. Jumping stmts
            // break

                // let i = 1;

                // while (i <= 5) {

                //     if(i == 4){
                //         break;
                //     }

                //     console.log(i);
                //     i++;
                // }

            // continue

                // let i = 0;

                // while (i < 5) {

                //     i++;

                //     if (i == 4) {
                //         continue;
                //     }

                //     console.log(i);
                // }
