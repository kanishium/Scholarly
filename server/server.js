const express=require('express')

const app=express();
const cors=require('cors')

app.use(cors());
app.use(express.json())

app.post('/api/contact',(req,res)=>{
    console.log(req.body)
    res.json({message:"hey its working"})
})


app.listen(5000,()=>{
    console.log("server running")
})

