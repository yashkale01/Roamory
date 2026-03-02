const express= require('express')
const { body }= require('express-validator')

const router= express.Router()
const {getUsers, registerUser, loginUser}= require('../controllers/userController')

router.get('', async (req, res)=> {
    await getUsers(req, res)
})

router.post('/register', [
    body('fullname').notEmpty().withMessage('Full name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({min: 6}).withMessage('Password must be at least 6 characters long'),
    body('role').notEmpty().withMessage('Role is required')
], async (req, res)=> {

    await registerUser(req, res)
})

router.post('/login', [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({min: 6}).withMessage('Password must be at least 6 characters long'),
    body('role').notEmpty().withMessage('Role is required')
], async (req, res)=> {
    await loginUser(req, res)
})

module.exports= router