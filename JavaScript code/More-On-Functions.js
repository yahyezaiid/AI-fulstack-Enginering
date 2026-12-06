
            //    =============================================================
                    //   More on function
            //    =============================================================
    // 1. funtion as object 
    // 2. Callback functions
    // 3. Nested functions 
    // 4. project BuiLd 


                //  1. function as object  ---> stores as variable and method
                      // 1.1 function as variable or function Expression 
                      const Greeting = function(name) {
                        return `Hello ${name}`
                      }
                      console.log(Greeting("anisa"));
                      console.log(Greeting("Geedi"))

                    //   1.2 Function as object 
                    const calculator = {
                        add : function (a,b) {
                            return a + b
                        },
                        sub : function(c,d) {
                            return c - d
                        },
                        mult : function (e,f) {
                            return e * f
                        }
                    }
                    // calling 
                    console.log("The result of 2 + 5 = " + calculator.add(2, 5));
                    console.log("The result of 5 - 2 = " + calculator.sub(5, 2));
                    console.log("The result of 5 * 2 = " + calculator.mult(5, 2));






                //  2. callback functions is a function passed into another function to be excute later
                function greeeet (name, clalback) {
                    console.log(name);
                    clalback();
                }
                greeeet("yahye ", function() {
                    console.log("callback excuted")
                }) 

                
                // calculator clalback
                function Calculator (a,b,operation) {
                    return operation (a,b)
                }
                const result = Calculator(3,4 , function(a,b) {
                    return (a + b);
                })
                console.log(result)



        



                







                






