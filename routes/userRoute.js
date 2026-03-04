const express= require('express')
const router= express.Router()
const { body }= require('express-validator')
const {getUser, getUsers, addUser, removeUser}= require('../controllers/userController')

router.get('/user/:userId', async (req, res)=> {
    await getUser(req, res)
})

router.get('/users', async (req, res)=> {
    await getUsers(req, res)
})

router.post('/users', [
    body('phone').isMobilePhone().withMessage('Valid phone number is required'),
    body('city').notEmpty().withMessage('City is required'),
    body('state').notEmpty().withMessage('State is required'),
    body('country').notEmpty().withMessage('Country is required'),
], async (req, res)=> {
    await addUser(req, res)
})

router.put('/users/:userId', [
    body('phone').isMobilePhone().withMessage('Valid phone number is required'),
    body('city').notEmpty().withMessage('City is required'),
    body('state').notEmpty().withMessage('State is required'),
    body('country').notEmpty().withMessage('Country is required'),
], async (req, res)=> {
    await updateUser(req, res)
})

router.delete('/users/:userId', async (req, res)=> {
    await removeUser(req, res)
})
