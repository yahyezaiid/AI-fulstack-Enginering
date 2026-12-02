                           

                        //    ======================================================
                                //  Conditional statement or Conditional rendering
                        //    ======================================================
        // conditional rendering or statement are calssified into three 
            // 1. if
            // 2. ifelse
            // 3. else  
            
                // example 1
    const name = 'yahye';
    if(name === 'yahye') {
        console.log("hello " + name);
    }
    else{
        console.log("yor name must be " + name)
    }
   
    // example 2 : student grade using if ifesle and else 
        const studentSCORE = 73;
        if(studentSCORE >=90) {
            console.log("A+")
        } else if (studentSCORE >=85) {
            console.log("A-")
        } else if (studentSCORE>=80) {
            console.log("B+")
        }else if (studentSCORE>=70) {
            console.log("B-")
        }
        else if (studentSCORE>=65) {
            console.log("C+")
        }
        else if (studentSCORE>=60) {
            console.log("C")
        }else if (studentSCORE>=55) {
            console.log("C-")
        }
        else if (studentSCORE>=50) {
            console.log("D")
        } else{
            console.log("you are failed")
        }
   
    //   =================================================================
                //    Logical operators and conditional rendering   
    //   =================================================================
      const hours = 20;
      if(hours >= 6 && hours < 18) {
        console.log("Good day sir")
      } else if (hours >=18 && hours <24){
        console.log("Good night")
      } else {
        console.log("Not found")
      }




      //   =================================================================
                //    switch case    
    //   =================================================================
    const fruit = "mango";
    switch (fruit) {
        case 'apple' : {
            console.log("apple's price is $2.4")
        } break;
        case 'banana' : {
            console.log("banana's price is $5")
        } break;
        case 'mango' : {
            console.log("mangoe's price is $6")
        }break
        default : {
            console.log("all fruits are sold out")
        }
    }
   




    //   =================================================================
                //    ternery operator
    //   =================================================================
    // ternary operator ---> waa qaab fudud ee u soo gaaabin karto if and ifelse 
    let fruits = "tufaax";
    fruits == 'tufaax' ? console.log('tufaax is ready') : console.log("missing fruits");


    // let points = 100;
    // points > 100 ? "Gold" : "Silver"
    // console.log(points)