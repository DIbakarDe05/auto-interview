const express = require('express');
const authMiddleware = require('../middleware/auth.middleware');
const interviewController = require('../controllers/interview.controller');
const upload = require('../middleware/file.middleware');
const interviewRouter = express.Router();

/**
 * @route POST /api/interview
 * @description Create a new interview report based on the candidate's resume, self-description, and job description
 * @access Private
 */

interviewRouter.post('/', authMiddleware.authUser, upload.single('resume'), interviewController.generateInterviewReportController);

/**
 * @route GET /api/interview
 * @description Get all interview reports for the current user
 * @access Private
 */
interviewRouter.get('/', authMiddleware.authUser, interviewController.getAllInterviewReportsController);

/**
 * @route GET /api/interview/report/:interviewId
 * @description Get a specific interview report by its ID
 * @access Private
 */

interviewRouter.get('/report/:interviewId', authMiddleware.authUser, interviewController.getInterviewReportbyIdController);


interviewRouter.post('/resume/pdf/:interviewReportId', authMiddleware.authUser, interviewController.generateResumePdfController);


module.exports = interviewRouter;