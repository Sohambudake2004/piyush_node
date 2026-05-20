const fs = require("fs");

//This is synchronous write call
//fs.writeFileSync('./test.txt', "Hey There");

//Asynchronous write call 
//fs.writeFile("./test.txt", "Hello World Async", (err) => {});

//synchronous read call
 const result = fs.readFileSync("./contacts.txt", "utf-8");
 console.log(result);

//(imp)async read call
// fs.readFile("./contacts.txt", "utf-8", (err, result) => {
//     if(err){
//         console.log("Error", err);
//     }else{
//         console.log(result);
//     }
// });



//sync append call
//fs.appendFileSync("./test.txt", `Hey There\n`);
//fs.appendFileSync("./test.txt", new Date().getDate().toLocaleString()); // gives date
//fs.appendFileSync("./test.txt", `${Date.now()} Hey There\n`);

