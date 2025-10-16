//promise.all
//  Promise.all([promise1() , promise2()])
// .then((result)=>console.log(result))
// .catch((error) => console.log(error))


//promise.allsettled
// Promise.allSettled([promise1() , promise2()])
// .then((result)=>console.log(result))
// .catch((error) => console.log(error))

//promise.race
Promise.race([promise1() , promise2()])
.then((result)=>console.log(result))
.catch((error) => console.log(error))

function promise1(){
       return new Promise((resolve , reject )=>{
              setTimeout(() => {
                     resolve("promise 1");
              }, 2000);               
       });
      
}
function promise2(){
       return new Promise((resolve , reject )=>{
              setTimeout(() => {
                     resolve("promise 2");
                    //reject(new Error("failed... "));
              }, 1000);               
       });
      
}