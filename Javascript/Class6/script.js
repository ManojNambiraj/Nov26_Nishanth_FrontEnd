// Callback Functions:

    // Example 1:

        // function greetings(name){
        //     console.log("Hello " + name);
        // }

        // function display(greetings){
        //     greetings("John")
        // }

        // display(greetings)

    // Example 2:

        // function calculate(a, b, callback){
        //     let result = a * b;

        //     callback(result)
        // }

        // calculate(5, 6, (result) => {
        //     console.log("Multiplication: ", result);
        // })

// Built-in callbacks:

    // setTimeout

        // setTimeout(() => {
        //   console.log("hello");
        // }, 5000);

    // setInterval

        // let count = 0

        // setInterval(() => {

        //     if(count == 10){
        //         console.log("Happy Birthday");
        //     }else{
        //         count++;
        //         console.log(count);
        //     }

        // }, 2000)
    
// Array Methods: (MRF) --> ES6

    // let nums = [22, 45, 67, 89, 9, 12, 7, 2, 5, 45, 45, 45];

    // Map

        // let result = nums.map((item) => item * 2)

        // console.log(result);

    // Filter

        // let result = nums.filter((item) => item < 45)

        // console.log(result);
    
    // Reduce

        // let result = nums.reduce((prev, curr) => (prev + curr)/nums.length)

        // console.log(result);
    
