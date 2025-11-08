const express = require("express")
const app = express()
const PORT = process.env.PORT || 4000

app.get("/",((req,res)=>{
    res.status(200).json({msg:"hello this is cicd tech"})
}))



app.listen(PORT,()=>{
    console.log(`This port is running at port ,${PORT}`)
})