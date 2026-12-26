const express = require('express')
const router = express.Router();

const Person = require("./../models/person")

router.get('/' , async (req , res ) => {
    try{
        const persons = await Person.find();
        console.log("Fetched person data successfully")
        res.status(200).json(persons)
    }catch(err){
        console.log("Error fetching person data:", err);
        res.status(500).json({ error: "Failed to fetch person data" });
    }

   })


   
router.post('/' ,  async (req , res ) => {
    
    try{
          const data = req.body; // assume request body containt the person data
          const newPerson = new Person(data);  // create a new instance of the Person model with the data from the request body
          
          const response = await newPerson.save();
        
       //   res.send("Person data saved successfully")
         
          console.log("Person data saved successfully")
         
          res.status(200).json(response) 

    }catch(err){
          console.log("Error saving person data:", err);
          res.status(500).json({ error: "Failed to save person data" });
    }
    })


router.get('/:worktype' , async (req , res ) => { 
 
    const  worktype = req.params.worktype;
  try{
            if (worktype == "developer" || worktype == "designer" || worktype == "tester" || worktype == "manager"){
        
                    const response = await Person.find({ work : worktype });
                    res.status(200).json(response);
            }
            else{
                console.log("Invalid work type:", worktype);
                res.status(400).json({ error: "Invalid work type" });
            }
    }catch(err){
        console.log("Error fetching person data by work type:", err);
        res.status(500).json({ error: "Failed to fetch person data by work type" });
         
    }
})

router.put('/:id',  async (req , res ) => {

    try {
            const personID = req.params.id;
            const updatedPerson = req.body;
            const response =  await Person.findByIdAndUpdate( personID ,updatedPerson , {
                new:true ,
                runValidators: true,
            });
    
            res.status(200).json(response);

            if(!response){
              res.status(404).json({ error: "Person not found  " });
            }

        }catch(err){
         console.log("Error Updating person data:", err);
          res.status(500).json({ error: "Failed to Upadate person data" });
    }
})

router.delete('/:id',  async (req , res ) => {
    try {
      const personID = req.params.id;
      const deleteperson = req.body;
      const response =  await Person.findByIdAndDelete ( personID , deleteperson );

       res.status(200).json(response);

       if(!response){
              res.status(404).json({ error: "Person not found " });
            }

        }catch(err){
         console.log("Error Deleting person data:", err);
          res.status(500).json({ error: "Failed to Delete person data" });
    }


})
// edit fro testing 1 commit 1



module.exports = router 