// Functions: --> DRY

    // function demo(a){            // Definition
    //     console.log(a);
    // }

    // demo("hello");
    // demo("hi");
    // demo("hey");
    // demo(true)
    // demo(100);
    // demo([1,2,3,4,5]);

    // Types:
    
    // 1. Normal Function --> ES5

        // function multi(a, b){
        //     return a * b
        // }

        // console.log(multi(2, 5));
        // console.log(multi(7, 5));
        // console.log(multi(8, 5));

    // 2. Ananymous Function --> ES5

        // const multi = function(a, b){
        //     return a * b
        // }

        // console.log(multi(2, 5));
        
    // 3. Arrow Function --> ES6

        // const arr = (a, b) => a + b;

        // console.log(arr(5, 6));
    
    // 4. IIFE Function --> (Immediatly Invoked Function Expression)

        // (() => {
        //     console.log("Hi, I'm IIFE");
        // })()