console.log("starting....");

//callback hell
// readData((data)=>{
//   readCourses(data.name , (coureses)=>{
//        readMarks(coureses, (marks)=>{
//               console.log(marks);
//               })     
//        });
// });

//promises
// readData()
// .then((data)=> {return readCourses(data.name)})
// .then((courses) => { return readMarks(courses)})
// .then((marks) => console.log(marks))
// .catch((error) => console.log(error))


//async /await
async function displayMarks(){
       try{
              const data = await readData();
              const courses = await readCourses(data.name);
              const marks = await readMarks(courses);
              console.log(marks);
       }
       catch(error){
         console.log(error);
       }
      
}
displayMarks();

console.log("finished....");

function readData(){
       return new Promise((resolve , reject )=>{
              setTimeout(() => {
                     console.log("continue.....");
                     resolve ({id:"123" , name:"mohmaed"});
              }, 2000);               
       });
      
}

function readCourses(name ){
       return new Promise((resolve , reject )=>{
              setTimeout(()=>{
    resolve(["c++" , "nodejs" , "c#"]);
  },2000);
});
}

function readMarks(coureses ){
       return new Promise((resolve , reject )=>{
       setTimeout(()=>{
         resolve([90 , 80 , 74]);
       },2000);
});
     }