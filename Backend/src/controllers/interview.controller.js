const pdfParse=require('pdf-parse')
const generateInterviewReport=require("../services/ai.service")
const interviewReportModel=require('../models/interviewReport.model')

async function generateInterviewReportController(req,res){
    const resumeFile=req.file
    const resumeContent=await pdfParse(resumeFile.buffer)
    const {selfDescription,jobDescription}=req.body
    const interviewReportbyAi = await generateInterviewReport.generateInterviewReport({
        resume:resumeContent,
        selfDescription,
        jobDescription
    })
    
    const interviewReport=await interviewReportModel({
        user:req.user.id,
        resume:resumeContent,
        selfDescription,
        jobDescription,
        ...interviewReportbyAi
    })

    res.status(201).json({
        message:'Interview report generated successfully',
        interviewReport
    })

}
module.exports={generateInterviewReportController}