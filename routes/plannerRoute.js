const express= require('express')
const router= express.Router()
const { body }= require('express-validator')
const {getTripUsers, addTripUser, removeTripUser}= require('../controllers/userController')
const { getPlanners, getPlanner, addPlanner, updatePlanner, removePlanner } = require('../controllers/plannerController')

router.get('/planner/:planner_Id', async (req, res)=> {
    await getPlanner(req, res)
})

router.get('/planner', async (req, res)=> {
    await getPlanners(req, res)
})

router.post('/planner', [
    body('experience').notEmpty().withMessage('Experience is required'),
    body('rating').exists().withMessage('Rating is required')
    .isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
    body('phone').notEmpty().withMessage('Phone is required')
    .isMobilePhone().withMessage('Valid phone number is required'),
    body('city').notEmpty().withMessage('City is required'),
    body('state').notEmpty().withMessage('State is required'),
    body('country').notEmpty().withMessage('Country is required'),
    body('document_id').notEmpty().withMessage('Document ID is required'),
], async (req, res)=> {
    await addPlanner(req, res)
})

router.put('/planner/:plannerId', [
    body('phone').isMobilePhone().withMessage('Valid phone number is required'),
    body('city').notEmpty().withMessage('City is required'),
    body('state').notEmpty().withMessage('State is required'),
    body('country').notEmpty().withMessage('Country is required'),
], async (req, res)=> {
    await updatePlanner(req, res)
})

router.delete('/planner/:plannerId', async (req, res)=> {
    await removePlanner(req, res)
})
