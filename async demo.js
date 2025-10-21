<<<<<<< HEAD
//async function asyncDemo(){
  //          return "hello,Async !";
    //    }
//
  //      asyncDemo()
    //    .then((message)=>{
      //      console.log(message);
        //})

//

fetch('https://fakestoreapi.com/products')
.then(response=>response.json())
.then(data=>{
    console.log(data)
})
.catch(error=>{
console.log('error:',error)

=======
//async function asyncDemo(){
  //          return "hello,Async !";
    //    }
//
  //      asyncDemo()
    //    .then((message)=>{
      //      console.log(message);
        //})

//

fetch('https://fakestoreapi.com/products')
.then(response=>response.json())
.then(data=>{
    console.log(data)
})
.catch(error=>{
console.log('error:',error)

>>>>>>> a19dc82 (Initial commit)
})