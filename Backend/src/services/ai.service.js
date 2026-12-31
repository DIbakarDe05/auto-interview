const {GoogleGenAI}=require('@google/genai')
const {z} = require('zod')

const ai=new GoogleGenAI({
    apiKey:process.env.GEMINI_API_KEY
})

const interviewReportSchema = z.object({
    matchscore: z.number().describe('a score between 0 and 100 indicating how well the candidate matches the job description'),

    technicalQuestions: z.array(z.object({
        question: z.string().describe('The technical question can be asked in the interview'),
        intention: z.string().describe('The intention behind the technical question'),
        answer: z.string().describe('how to answer the technical question,what points to cover,what approach')
    })).describe('Technical questions that can be asked in the interview along with their intention and answer'),
    behavioralQuestions: z.array(z.object({
        question: z.string().describe('The technical question can be asked in the interview'),
        intention: z.string().describe('The intention behind the technical question'),
        answer: z.string().describe('how to answer the technical question,what points to cover,what approach')
    })).describe('Behavioral questions that can be asked in the interview along with their intention and answer'),

    skillGaps: z.array(z.object({
        skill: z.string().describe('The skill that the candidate is lacking'),
        severity: z.enum(['low','medium','high']).describe('The severity of the skill gap'),
    })).describe('The list of skills that the candidate is lacking along with their severity'),
    preparationPlan: z.array(z.object({
        day: z.number().describe('The day of the preparation plan'),
        focus: z.string().describe('The focus of the preparation plan'),
        tasks: z.array(z.string()).describe('The list of tasks to be done on that day')
    })).describe('The preparation plan for the candidate to improve their skills and prepare for the interview'),
    title: z.string().describe('The title of thejob for which the interview report'),
})

async function generateInterviewReport({resume,selfDescription,jobDescription}){

    const prompt = `Generate an interview report for a candidate with the following details:
                        Resume: ${resume}
                        Self Description: ${selfDescription}
                        Job Description: ${jobDescription}`

    const response=await ai.models.generateContent({
        model:'gemini-3.8-flash',
        contents: prompt,
        config:{
            responseMimeType:"application/json",
            responseJsonSchema: z.toJSONSchema(interviewReportSchema)
        }
    })

    const report = interviewReportSchema.parse(JSON.parse(response.text))
    console.log(report)
    return report
}

module.exports={
    generateInterviewReport
}
