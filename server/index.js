import * as http from "http";
// import http = require("http");


let value = "Hello World";
console.log("Node.js first program !!");


const server = http.createServer((req, res ) => {
    res.writeHead(200, { 'Content-Type' : 'application/json'});
    res.end(JSON.stringify({
        data : 'Hello World',
        response : "hi",
    }));
});

const hostname = '127.0.0.1';
server.listen(8000);


 