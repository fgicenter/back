const express = require('express')
const app = express()
const mongoose = require('mongoose')
const cors = require('cors')
const multer = require('multer')
const dotenv = require('dotenv')
const usersPath = require('./Route/UserRoute')
const productsPath = require('./Route/ProductRoute')
dotenv.config()

////// middelware//////
app.use(express.json()) 
app.use(cors())
app.use('/images',express.static('./images'))
app.use('/',productsPath)
app.use('/',usersPath)

///// Database Server Connect////1//
mongoose
    .connect(process.env.MONGO_URI)
    .then(()=> console.log("Database Server is Running"))
    .catch((error) => console.log("Database Server Connect Failed"))


/////////////// create storage ////////////
const storage = multer.diskStorage({
    destination: function(req,file,cb){
        cb(null,'./images')
    },
    filename: function(req,file,cb){
        cb(null, `${Date.now()}${file.originalname}`)
    }
})
const upload = multer({storage:storage})

app.post('/upload',upload.single('product'),(req,res)=> {
    res.json({
        success:1,
        image_url:`http://localhost:3000/images/${req.file.filename}`})
})
app.get('/',(req,res)=> {
    res.send("Welcome")
})
/////// run server /////////////////
const port = 3000
app.listen(port,()=> {
    console.log("Server is Running........")
})