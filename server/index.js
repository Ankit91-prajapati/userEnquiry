let express = require('express')
let cors = require('cors')
let enquiryRoutes = require('./app/routes/web/enquiryRoutes')
let mongoose = require('mongoose')
require("dotenv").config();
let  app = express()
app.use(cors())
app.use(express.json());
app.use('/api/web/enquiry' ,enquiryRoutes)

mongoose.connect(process.env.DBURL).then(()=>{
    console.log("connected to mongoDB");
    app.listen(process.env.PORT ||3000 ,()=>{
       console.log("server started")
    })
}).catch((err)=>{console.log(err)})