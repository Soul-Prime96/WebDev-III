// const A=require('http')
// const server=A.createServer((req, res)=>{                                 //createServer is a function http class
//     res.writeHead(200,{'content-type':'text/html'});
//     res.end(`
//         <!DOCTYPE html>
//         <html>
//         <head>
//             <title>Basic Server</title>

//             <style>
//                 body {
//                     font-family: Arial, sans-serif;
//                     background-color: #f2f2f2;
//                     text-align: center;
//                     padding-top: 100px;
//                 }

//                 .container {
//                     background-color: white;
//                     width: 400px;
//                     margin: auto;
//                     padding: 30px;
//                     border-radius: 10px;
//                     box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
//                 }

//                 h1 {
//                     color: #333;
//                 }

//                 p {
//                     color: #666;
//                 }

//                 button {
//                     padding: 10px 20px;
//                     background-color: #333;
//                     color: white;
//                     border: none;
//                     border-radius: 5px;
//                 }
//             </style>
//         </head>

//         <body>

//             <div class="container">
//                 <h1>Basic Server</h1>

//                 <p>
//                     My exp3.js working toh hai
//                 </p>

//                 <button>Lets goooooo</button>
//             </div>

//         </body>
//         </html>
//     `);
// });
// server.listen(3500,()=>{
//     console.log("Server is running is port 3000")
// });                        





// used for dynamic html file showing on server
const A=require('http');
const fs=require('fs');
const server=A.createServer((req,res)=>{
    fs.readFile('index.html',(err,data)=>{
        if(err){
            res.writeHead(500,{'content-type':'text/plain'});
            res.end('Error loading HTML file');
            return;
        }
        res.writeHead(200,{'contnet-type':'text/html'});
        res.end(data);
    });
});

server.listen(3600, ()=>{
    console.log("Server is running on port 3500");
})