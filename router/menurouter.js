const express = require('express')
const router = express.Router();

const Menu = require("../models/menu")



router.post('/' , async (req , res ) => {
    try{
        const data = req.body; // assume request body contains the menu data
        const newMenu = new Menu(data);  // create a new instance of the Menu model with the data from the request body
         const response = await newMenu.save();

         console.log("Menu data saved successfully")
         res.status(200).json(response)

    }catch(err){
        console.log("Error saving menu data:", err);
        res.status(500).json({ error: "Failed to save menu data" });
    }

})

router.get('/' , async (req , res ) => {
    try{
        const menus = await Menu.find();
        res.status(200).json(menus)
        
    }catch(err){
        console.log("Error fetching menu data:", err);
        res.status(500).json({ error: "Failed to fetch menu data" });
    }
  
   })

   
   router.put('/:id',  async (req , res ) => {
   
       try {
               const personID = req.params.id;
               const updatedPerson = req.body;
               const response =  await Menu.findByIdAndUpdate( personID ,updatedPerson , {
                   new:true ,
                   runValidators: true,
               });
       
               res.status(200).json(response);
   
               if(!response){
                 res.status(404).json({ error: "Menu item not found  " });
               }
   
           }catch(err){
            console.log("Error Updating menu data:", err);
             res.status(500).json({ error: "Failed to Upadate menu data" });
       }
   })
   
   router.delete('/:id',  async (req , res ) => {
       try {
         const personID = req.params.id;
         const deleteperson = req.body;
         const response =  await Menu.findByIdAndDelete ( personID , deleteperson );
   
          res.status(200).json(response);
   
          if(!response){
                 res.status(404).json({ error: "Menu item not found " });
               }
   
           }catch(err){
            console.log("Error Deleting menu data:", err);
             res.status(500).json({ error: "Failed to Delete menu data" });
       }
   
    
   })

   module.exports = router

   // changes testing 2 commit 2
