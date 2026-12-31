require('dotenv').config()
const app=require('./src/app')
const connectDB=require('./src/config/database')
const {generateInterviewReport}=require('./src/services/ai.service')

connectDB()

generateInterviewReport({
    resume: "I have experience in React, Node.js and MongoDB.",
    selfDescription: "I am a passionate full-stack developer.",
    jobDescription: "Looking for a MERN stack developer."
}).catch(console.error)



app.listen(3000,(req,res)=>{
    console.log('server started successfully')
})