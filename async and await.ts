<<<<<<< HEAD
async and await:
------------------
1. Async and await are modern features that simplify working with promises.they enable writing 
asynchronous code in a more readable,synchronous-like manner.

async function:
--------------
 a function declared with the async keyword.
 always returns a promise,implicitly or explicitly.
 if the function returns a value, it resolves  to a promise with that value.
 if an error is thrown, it rejects the promise with the error.

 await Expression:
 -------------------
    can only be used inside async function.
    pauses the execution of the function until the promise is resolved or rejected.
    resumes execution and returns resolved value of the promise.

    create async function:
    ----------------------
        to declare an async function, use the async keyboard before the function declaration.

        async function asyncDemo(){
            return "hello,Async !";
        }

        asyncDemo()
        .then((message)=>{
            console.log(message);
        })
        ========================================================================================
        Fetch API:
        ------------
        The Fetch API is a modern interface for making HTTP requests.it is built into browsers and
         provides a simpler and more powerful way to make netwoerk requests compared to older methods like
          XMLHTTPRequests.
1.Promise-based: the fetch api returns a promise that resolves to the response object.
2. asynchronous :Handling request basynchronously,preventing blocking of the   main thread.

        It supports ->streaming response,cusstom request HEaders,cors
        (cross-origin resource sharing)

        syntax:-
        ----------------
        fetch(URL,option)
            .then((response)=>{
                
            })
            .catch(error=>{
                //handle any error
=======
async and await:
------------------
1. Async and await are modern features that simplify working with promises.they enable writing 
asynchronous code in a more readable,synchronous-like manner.

async function:
--------------
 a function declared with the async keyword.
 always returns a promise,implicitly or explicitly.
 if the function returns a value, it resolves  to a promise with that value.
 if an error is thrown, it rejects the promise with the error.

 await Expression:
 -------------------
    can only be used inside async function.
    pauses the execution of the function until the promise is resolved or rejected.
    resumes execution and returns resolved value of the promise.

    create async function:
    ----------------------
        to declare an async function, use the async keyboard before the function declaration.

        async function asyncDemo(){
            return "hello,Async !";
        }

        asyncDemo()
        .then((message)=>{
            console.log(message);
        })
        ========================================================================================
        Fetch API:
        ------------
        The Fetch API is a modern interface for making HTTP requests.it is built into browsers and
         provides a simpler and more powerful way to make netwoerk requests compared to older methods like
          XMLHTTPRequests.
1.Promise-based: the fetch api returns a promise that resolves to the response object.
2. asynchronous :Handling request basynchronously,preventing blocking of the   main thread.

        It supports ->streaming response,cusstom request HEaders,cors
        (cross-origin resource sharing)

        syntax:-
        ----------------
        fetch(URL,option)
            .then((response)=>{
                
            })
            .catch(error=>{
                //handle any error
>>>>>>> a19dc82 (Initial commit)
            })