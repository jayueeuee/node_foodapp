
// const mongoose = require('mongoose')

// // MongoDB URL
// //const mongourl = "mongodb://127.0.0.1:27017/foodapp"
// const mongourl = 'mongodb+srv://jayrahane3115:jayrahane3115@cluster0.bvuwhbc.mongodb.net/fooddeliveryapp?retryWrites=true&w=majority'
// // Connect to MongoDB
// mongoose.connect(mongourl) 

// .then(() => { console.log("Database is connected successfully") })
// .catch((err) => { console.log("Error in connecting to database:", err) })

// // Get the default connection 
// const db = mongoose.connection

// // Event listeners
// db.on('disconnected', function () {
//     console.log("Database is disconnected")
// })

// db.on('connected', function () {
//     console.log("Database is connected")
// })

// module.exports = db 
 

const mongoose = require('mongoose');
const dns = require('dns');

// Fix DNS resolution for MongoDB Atlas
dns.setServers(['8.8.8.8', '1.1.1.1']);  // Use Google's and Cloudflare's DNS servers

// MongoDB connection URL
const mongourl = 'mongodb+srv://jayrahane3115:jayrahane3115@cluster0.bvuwhbc.mongodb.net/fooddeliveryapp?retryWrites=true&w=majority';

// Connect to MongoDB
mongoose.connect(mongourl, {
    serverSelectionTimeoutMS: 15000 // 15 seconds timeout for server selection
})
.then(() => {
    console.log('Database is connected successfully');
})
.catch((err) => {
    console.log('Error in connecting to database:', err.message);
});

const db = mongoose.connection;

db.on('disconnected', () => {
    console.log('Database is disconnected');
});

module.exports = db;
