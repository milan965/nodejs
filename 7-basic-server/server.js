const http = require('http')

// create port
const port = 8000;
//create server
const server = http.createServer((req,res)=>{
    if(req.url === "/"){
        res.end("Home Page")
    }else if(req.url === "/about"){
        res.end("About Page")
    }else if(req.url === "/contact"){
        res.end("Contact Page")
    }else{
        res.end("404")
    }
})

//start server
server.listen(port,()=>{
    console.log(`server is run on port :- ${port}`);
})