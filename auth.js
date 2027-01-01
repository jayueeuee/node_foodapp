const passport = require('passport');
const localStrategy = require('passport-local').Strategy;
const Person = require("./models/person")



const LocalAuthentication = passport.authenticate('local', {session:false}) ;  
 
//Authentication using passport.js
passport.use(new localStrategy(async (username , password , done) => { // done is a callback function that is called when the authentication process is complete

    try {
            const user = await Person.findOne({ username: username });

            if(!user){
                return done(null , false , { message : "Incorrect username" })
                console.log("Incorrect username");
            }
            const isMatch = await user.password === password ? true : false;
            if(isMatch){
                return done(null , user);
                console.log("User authenticated successfully");
            }else{
                return done(null , false , { message : "Incorrect password" })
                console.log("Incorrect password");

            }
        }catch(err){
            return done(err);
            console.log("Error in authentication:", err)
        }
}));
module.exports = LocalAuthentication;