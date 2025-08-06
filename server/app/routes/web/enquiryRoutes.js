let express = require('express')
let enquiryRoutes = express.Router()
const { userList, userInsert,  userDelete, userUpdate ,enquirySingleRow } = require("../../controllers/web/userEnquiryController")
enquiryRoutes.get('/view' , userList)
enquiryRoutes.post('/insert' , userInsert)
enquiryRoutes.put('/update/:id' , userUpdate)
enquiryRoutes.delete('/delete/:id' , userDelete)
enquiryRoutes.get('/single/:id' , enquirySingleRow)

module.exports = enquiryRoutes