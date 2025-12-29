
const sendErrorResponse=(res,err)=>{

const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";
return res.status(statusCode).json({
     message:message,
     status:false
})
}


const sendResponse = (res,data ,statusCode)=>{
    return res.status(statusCode).json({
        status:true,
        data
        
        
    })
}
module.exports ={
sendErrorResponse,
sendResponse
}

// const sendErrorResponse=(res,statusCode,message )=>{

// let statusCode = err.statusCode 
// let message = err.message;
// return res.status(statusCode).json({
//      message:message,
//      status:false
// })
// }


