 
 const {sendErrorResponse,sendResponse} = require("../utils/response.js")//handling all error


 const getProductById = (req,res)=>{
       
    try{
       const productNumber = req.params.id
       if(isNaN(productNumber  ))
       {
        let err = new Error("Id number should be integer")
        err.statusCode = 400
        throw err;
       }
       return sendResponse(res,productNumber,200)
    }catch(error){
        return sendErrorResponse(res,error)
    }
 }

 const postProduct = (req,res)=>{
    const id = parseInt(req.params.id)
    res.send(`Fetching product with ID: `)
}


module.exports = {
    getProductById,
    postProduct,
    
}
// const post2ProductById = (req,res)=>{
//     res.send("A new product created")
// }
// const post3ProductById = (req,res)=>{
//     const id = parseInt(req.params.id)
//     res.send(`A new product created by Id:${id}`)
// }