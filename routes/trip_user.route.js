const express= require('express')
const router= express.Router()
const { body }= require('express-validator')
const {getTripUsers, addTripUser, removeTripUser}= require('../controllers/trip_userController')

router.get('/tripusers/:tripUserId', async (req, res)=> {
    await getTripUsers(req, res)
})

router.post('/tripusers', [
    body('phone').isMobilePhone().withMessage('Valid phone number is required'),
    body('city').notEmpty().withMessage('City is required'),
    body('state').notEmpty().withMessage('State is required'),
    body('country').notEmpty().withMessage('Country is required'),
], async (req, res)=> {
    await addTripUser(req, res)
})

router.delete('/tripusers/:tripUserId', async (req, res)=> {
    await removeTripUser(req, res)
})
