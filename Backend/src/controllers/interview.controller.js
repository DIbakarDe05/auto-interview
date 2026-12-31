const pdfParse=require('pdf-parse')
const generateInterviewReport=require("../services/ai.service")
const interviewReportModel=require('../models/interviewReport.model')

async function generateInterviewReportController(req,res){
    const resumeFile=req.file
    const resumeContent=await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText()
    const {selfDescription,jobDescription}=req.body
    const interviewReportbyAi = await generateInterviewReport.generateInterviewReport({
        resume:resumeContent.text,
        selfDescription,
        jobDescription
    })
    
    const interviewReport=await interviewReportModel({
        user:req.user.id,
        resume:resumeContent.text,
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