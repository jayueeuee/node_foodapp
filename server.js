const express = require("express")
const app = express();
const db = require("./db")
const dns = require('dns');
require('dotenv').config();

const passport = require('passport');
const localAuthentication = require('./auth');



dns.setServers(['8.8.8.8', '1.1.1.1']);

// Middleware to read JSON data
app.use(express.json());

app.use(passport.initialize());//



// Middleware to log requests
const logrequest = (req , res , next ) => {
    console.log(`[${new Date().toLocaleString()}] log created on : '${req.originalUrl}' with method : '${req.method}'`);
    next(); // move to the next middleware or route handler
}

app.use(logrequest); // Apply the logging middleware to all routes

app.use(passport.initialize());// 

//===============================================================================================

app.get('/', localAuthentication , function (req , res ){

    res.send("Welcome to Food Delivery App.............")
})
//===============================================================================================

app.get('/myorders' , function (req , res ){
    res.send("Here are your orders")
})
//===============================================================================================
                        //person get/post/put/delete

                

const personRouter = require('./router/personrouter');
app.use('/person', localAuthentication, personRouter);

const menuRouter = require('./router/menurouter');
app.use('/menu', menuRouter);  




//===============================================================================================consy
const PORT = process.env.PORT || 3000;
app.listen(PORT, function(){
    console.log(`Server is running on port localhost:${PORT}`)
})      
   

