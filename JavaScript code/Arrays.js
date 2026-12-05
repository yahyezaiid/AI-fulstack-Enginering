//   ===================================================================
                        //    ARRAYS
        //   ===================================================================
    // Arrays --- > store more data in one variable
    // Arrays include :
        // push ---> add at the end
        // pop ---> remove at the end
        // unshift ---> add at the front
        // shift ---> remove at the front
    // arrays is used what call INDEXS . indexs started at 0, use comma(,) every word 
    // for examples 

    const days = ["sabdi","Axad","Isniin","Talaado","Arbaco","Khamiis","Jimco"]
    console.log(days[3])   // specific day 
    console.log(days.length)   // length of your array
    days[2] = "yahye day"  // change specific day
    console.log(days.indexOf("Isniin")) 
    console.log(days.includes("qare"))    // check are in arry
    console.log(Array.isArray(days))  // check it's array 

    // adding and removing array 
    //   push --- add end 
    //   pop  ---> remove end
    //   splice ---> add and remove specific array 
    days.push("jimco 2");    //  push --- add end 
    days.pop()    // pop  ---> remove end
    days.splice(1,4);   //  splice ---> remove specific array 
    days.splice(3,0,"Khamiis", "Jimco");     // splice ---> add specific array 

    // shift ---> remove front
    // unshift ---> add front
    days.shift("Sabdi")
    days.unshift("saturday")



        // four ways to make empty your array 

        // []
        // days = [];

        // // length = 0
        // days.length = 0;    

        // // splice(0, days.length)
        // days.splice(0,days.length)

        // while(days.length >0) {
        //     days.pop()
        // }




        // looping through array 
        // we use loop foreach loop 
        days.forEach((maaLmo) => {
            console.log(maaLmo)
        })
        
        let numbers = [1,2,3,4,5,6,7,8,9,10];
        numbers.forEach((num) => {
            console.log(num);
            console.log(num * 2);
        })




        // arrays most important 
        // iteration (forEach,Map, filter, reduce )

        // forEach
        days.forEach((maalmo) => {
            console.log(maalmo)
        })
        // map 
        let resukt = days.map((maaLMO) => {
        console.log("new " + maaLMO)
        }); 
        // filter 
        let result2 = days.filter((MAALMO) => {
            console.log("Second " + MAALMO)
        })
        // reduce 
        let numberS = [10,20,30]
        let total = numberS.reduce((sum,numberS) => {
            return sum + numberS
        },0)

    console.log(days)   /// it shows all the days

