const express=require("express")
const router=express.Router()
const app=express()
const path=require("path")
app.use(express.json())
app.use(express.urlencoded({extended:true}))
// app.use(express.static(path.join(__dirname,'/public')))


// type of url
            // http://localhost:3000/student/s100           url parameter
            // http://localhost:3000/student/s100/branch/btech           url parameter
            // http://localhost:3000/product/?pid=100&pname=mobile           query string
        


const logger = (req, res, next) => {
    console.log(
        `${req.method} ${req.url} - Status: ${res.statusCode}`
    );

    next();
};
app.use(logger)

router.get("/",(req,res,next)=>{
    const token=req.header("token")
    if(token){
        return next()
    }
   return res.status(400).json({"error":"Not valid user"})
},(req,res)=>{
    res.send("Welocme to get request")
})

router.get("/product",logger,(req,res)=>{
    const pid=req.query.pid
    const pname=req.query.pname
    res.send("product pid: "+pid+"<br>product name: "+pname)
})

module.exports=router;