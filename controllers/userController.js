
//  const { response } = require("express");
const {sendErrorResponse,sendResponse} = require("../utils/response.js")//handling all error

const getUserById = (req,res,next)=>{

     try{
        const user = req.params.id;
       
        if(user>50)
        {
          let err = new Error("No user found")
          err.statusCode = 404

          throw err;
         }

        
          return sendResponse(res,user,200);

      } catch(error){

           return sendErrorResponse(res,error)
        
      }
    
     
}

const postUser = (req,res,next)=>{
      try{
     const {name,email} = req.body;
     if(!name || !email)
     {
          let err = new Error("Name and email are required")
          err.statusCode = 400;
          throw err;
    }
    const user = {id:1,name,email}

    return sendResponse( res,user, 201 )
}
catch (error){
       return sendErrorResponse(res,error)
}
}

module.exports = {
    postUser,
    getUserById
}
 
