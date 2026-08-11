// step1 import http module
const http=require('http');
//step2  create the server using createServer
const server=http.createServer((req,resp)=>{
    //step 4 create the head 
   resp.writeHead(200,{'content-type':'text/html'})
   //step 5 write information of college using write() function
   resp.write(`<h1>BLDEA's Commerce BHS Arts & TGP Science college </h1>`);
   resp.write(`<h2>Started in year 1963</h2>`);
   resp.write(`<h3>Located in Jamkhandi</h3>`);
   //step 6 end the responce using end() function
   resp.end();
});
//step 3 create server on perticular port number
server.listen(3000,()=>{console.log("server has been started")});