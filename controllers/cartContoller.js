
 const {sendErrorResponse, sendResponse} = require("../utils/response.js")//handling all error


const getCartById = (req,res)=>{
    try{
        const cart = req.params.id
     if(cart>100){
           let err = new Error("Id is out of cart")
           err.statusCode = 404;
           throw err;
    }
    return sendResponse(res,cart,200)
    }
    catch(error){
        return sendErrorResponse(res,error)
    }
  
}
const postCartById =(req,res)=>{
      try{
         const {cartProduct,cartList} = req.body
         if(!cartProduct||!cartList)
         {
            let err = new Error("Product and total cart number is mendatory")
            err.statusCode = 400
            throw err;
        }
        let cart = {id:1,cartProduct,cartList}
        return sendResponse(res,cart,201)

    }catch(error){
          return sendErrorResponse(res,error)

      }
    }

module.exports = {
    getCartById,
    postCartById
}

