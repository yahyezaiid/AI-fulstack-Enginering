                //    ==========================================================
                            //   Variables and Data type
                //    ==========================================================

    // variables are used to store data in a program.
    // there are 4 types of variables in javascript.
    // var, let, const, and function.
    // var is used to declare a variable in javascript.
    // let is used to declare a variable in javascript.
    // const is used to declare a variable in javascript.
    // function is used to declare a function in javascript.
    // var is used to declare a variable in javascript.
    // var is used to declare a variable in javascript.

    // vaiables waa in meel wax lagu kaaydiyo
    // variable --> primative --> number, string, boolean, null, undefined, symbol, float(decimal)
    // variable --> non-primative --> object, array, function

    // variable can create 3 ways and they are:
        //  let ---> new
        //  const ---> new
        // var ---> old  

        // let and const are the new ways to create variables in javascript.
        // var is the old way to create variables in javascript.
        // let and const are the new ways to create variables in javascript.

        // Data type 

        // 1.string ---> ('') ,(""), (``)
        const name1 = 'John';
        const name2 = "Abdi said";
        const name3 = `sh. ali`;
        // read 
        console.log(name1);
        console.log(name2);
        console.log(name3);

        // 2. number ---> 1, 2, 3, 4, 5, 6, 7, 8, 9, 0
        const age = 20;
        const age2 = 21;
        const age3 = 22;
        // read
        console.log(age);
        console.log(age2);
        console.log(age3);

        // 3. boolean ---> true, false
        const isStudent = true;
        const isEmployee = false;
        // read
        console.log(isStudent);
        console.log(isEmployee);

        // 4. null ---> null
        const empty = null;
        // read
        console.log(empty);

        // 5. undefined ---> undefined
        // const undefined = undefined;
        // read
        // console.log(undefined);

        // 6. symbol ---> symbol
        const symbol = Symbol('symbol');
        // read
        console.log(symbol);

        // 7. float ---> 1.2, 2.3, 3.4, 4.5, 5.6, 6.7, 7.8, 8.9, 9.0
        const float = 1.2;
        const float2 = 2.3;
        // read
        console.log(float);
        console.log(float2);

        // // 8. object ---> object
        // const person = {
        //     name: 'John',
        //     age: 20,
        //     isStudent: true,
        // };
        // // read
        // console.log(person);    

        // // 9. array ---> array
        // const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
        // // read
        // console.log(numbers);

        // // 10. function ---> function
        // function add(a, b) {
        //     return a + b;
        // }
        // // read
        // console.log(add(1, 2));

        // // 11. date ---> date
        // const date = new Date();
        // // read
        // console.log(date);

        // // 12. regex ---> regex
        // const regex = /a/g;
        // // read
        // console.log(regex);

        // // 13. error ---> error
        // const error = new Error('error');
        // // read
        // console.log(error);

        // // 14. map ---> map
        // const map = new Map();
        // // read
        // console.log(map);

        // // 15. set ---> set
        // const set = new Set();
        // // read
        // console.log(set);   

        // // 16. promise ---> promise
        // const promise = new Promise((resolve, reject) => {
        //     resolve('success');
        // });
        // // read
        // console.log(promise);

        // // 17. async/await ---> async/await
        // const asyncFunction = async () => {
        //     return 'success';
        // };
        // // read
        // console.log(asyncFunction());

        // // 18. generator ---> generator
        // const generator = function* () {
        //     yield 'success';
        // };
        // // read
        // console.log(generator());

        // // 19. class ---> class
        // const Class = new Class();
        // // read 
        // console.log(Class);

        // // 20. module ---> module
        // const module = new Module();
        // // read
        // console.log(module);

        // // 21. namespace ---> namespace
        // const namespace = new Namespace();
        // // read
        // console.log(namespace);

        // // 22. bigint ---> bigint
        // const bigint = BigInt(123456789012345678901234567890);
        // // read
        // console.log(bigint);

       

        
        // variable restrictions
        // 1. variable name can only contain letters, numbers, and underscores
        // 2. variable name cannot start with a number
        // 3. variable name cannot contain spaces
        // 4. variable name cannot be a reserved word

        // variable naming conventions
        // 1. variable name should be descriptive
        // 2. variable name should be camelCase
        // 3. variable name should be snake_case
        // 4. variable name should be PascalCase
        // 5. variable name should be kebab-case
        // 6. variable name should be camelCase
        // 7. variable name should be snake_case
        // 8. variable name should be PascalCase
        // 9. variable name should be kebab-case
        // 10. variable name should be camelCase

        // variable scope

        // 1. global scope
        // example
        let X = 10;
        console.log(X);

        // 2. local scope
        // example
        let x = 10;
        if(true){
            let x = 20;
            console.log(x);
        }
        console.log(x);
        // 3. block scope
        // example
        let x = 10;
        if(true){
            let x = 20;
            console.log(x);
        }
        console.log(x);
        // 4. function scope
        // example
        function x(){
            let x = 10;
            console.log(x);
        }
        x();
        console.log(x);
        // 5. module scope
        // example
        module.exports = {
            x: 10
        }
        console.log(x);

        // 6. class sco
        // example
        class x{
            constructor(){
                this.x = 10;
            }
        }
        console.log(x);
        // 7. namespace scope
        // example
        namespace.exports = {
            x: 10
        }
        console.log(x);

        // 8. bigint scope
        // example
        const bigint = BigInt(123456789012345678901234567890);
        console.log(bigint);

        // 9. symbol scope
        // example
        const symbol = Symbol('symbol');
        console.log(symbol);
        // 10. map scope
        // example
        const map = new Map();
        map.set('x', 10);
        console.log(map);
        // 11. set scope
        // example
        const set = new Set();
        set.add(10);
        console.log(set);

        // 12. promise scope
        // example
        const promise = new Promise((resolve, reject) => {
            resolve('success');
        });
        console.log(promise);
        // 13. async/await scope
        // example
        const asyncFunction = async () => {
            return 'success';
        };
        console.log(asyncFunction());

        // variable hoisting
        // 1. variable hoisting is the process of moving the variable declaration to the top of the scope
        
