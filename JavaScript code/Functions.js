                   
                //    ============================================================
                                // Functions 
                //    ===========================================================
        // functions is a building block of code 

        // function is classified into two parts 
            //   1. declaration function or regular function
            //   2. Express function.

            function Greet() {
                console.log("hello yahye welcome to js")
            }
            Greet();

            // parameters and arguments 
            function greeting(name) {
                console.log("hello " + name)
            }
            greeting("yahye abdi said ali ")
            greeting("muxsin abdi said ali ")
            greeting("mohamed abdi said ali ")

            function info(name,Class,age,phone) {
                console.log("======== INFORMATION ==========")
                console.log("my name is " + name + " my class is " + Class + " I'm " + age + " years old" + " and my phone is " + phone)
            }
            info("yahye " , "CA236" , 22 , 612100534);
            info("ciise " , "CA232" , 12 , 612100534);
            info("farhiyo " , "CA233" , 32 , 612100534);
            info("hidaayo " , "CA234" , 44 , 612100534);
            info("hibaaq " , "CA231" , 88 , 612100534);


            // function scope 
            function num () {
                const scope = "I'm web design";
                console.log(scope)   // it's work here
            }
            num();
            // console.log(scope)   // it's not work here


            // global function
            const globaL = "i am web dev";
            function global () {
                console.log(globaL);
            }
            global();
            console.log(globaL);









            // 2. Expression function
        // . named                  . anonymas

        // named function waa markaa magac siiso funtion kaaga
        const result = function result () {
            const scope = "i am mobile app dev";
            console.log(scope)
        }
        // call 
        result();


        // Anonymas function --> waa marka magaca ka tagto funtion kaaga
        const resuL = function () {
            const scope = "i am a technician person";
            console.log(scope);
        }
        // call 
        resuL();




        // Arrow function  ===> waa qaab gaaban oo function-ka loo qoro
        const add = (a,b) =>{
            return a + b;
        }
        console.log( add(5,10))

        // arrow in one line 
        const adD = (s,v) => s + v;
        console.log(adD(2,3))


        // IIFE function
        // (function(magac) {
        //     console.log(magac)
        // }) ("yahye abdi said")


        