// const mongoose = require('mongoose')

// // mongoDB url 
// const mongourl = "mongodb://localhost:27017/fooddeliveryapp"

// // 
// mongoose.connect(mongourl , 
//     {useNewUrlParser : true ,
//    useUnifiedTopology : true})

//    // get the default connection
// const db = mongoose.connection;


// // event listeners for database connection
// db.on('connected' , function(){
//     console.log("Database is connected successfully")
// })

// db.on('error' , function(){
//     console.log("Error in connecting to database")
// })

// db.on('disconnected' , function(){
//     console.log("Database is disconnected")
// })

// module.exports = db;




const mongoose = require('mongoose')

// MongoDB URL
const mongourl = "mongodb://127.0.0.1:27017/foodapp"

// Connect to MongoDB
mongoose.connect(mongourl )

.then(() => { console.log("Database is connected successfully") })
.catch((err) => { console.log("Error in connecting to database:", err) })

// Get the default connection
const db = mongoose.connection

// Event listeners
db.on('disconnected', function () {
    console.log("Database is disconnected")
})

// db.on('connected', function () {
//     console.log("Database is connected")
// })

module.exports = db 
 