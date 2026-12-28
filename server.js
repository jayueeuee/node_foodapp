const express = require("express")
const app = express();
const db = require("./db")
 
const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);




// Middleware to read JSON data
app.use(express.json());


//===============================================================================================

app.get('/' , function (req , res ){

    res.send("Welcome to Food Delivery App.............")
})
//===============================================================================================

app.get('/myorders' , function (req , res ){
    res.send("Here are your orders")
})
//===============================================================================================
                        //person get/post/put/delete

const personRouter = require('./router/personrouter');
app.use('/person', personRouter);

    // newPerson.name = person.name;
//===============================================================================================
      // Menu get/post

const menuRouter = require('./router/menurouter');
app.use('/menu', menuRouter);  


//===============================================================================================
app.listen(3000 , function(){
    console.log("Server is running on port localhost:3000")
})      
   



