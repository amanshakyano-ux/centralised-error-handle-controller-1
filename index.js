const express = require("express") 

const app = express();

const users = require("./routes/userRoutes.js")
const products = require("./routes/productRoutes.js")
const carts = require("./routes/cartRoutes.js")

app.use(express.json())

app.use("/users",users)
app.use("/products",products)
app.use("/cart",carts)


const port = 3000;
app.listen(port,()=>{ console.log(`server is running on http://localhost:${port}`)})
 