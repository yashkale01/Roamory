const express= require('express')
const { body }= require('express-validator')
const verifyToken= require('../middlewares/authMiddleware')
const router= express.Router()
const { registerAuth, loginAuth, getAuthorizers}= require('../controllers/authController')

router.get('', async (req, res)=> {
    await getAuthorizers(req, res)
})

router.post('/register', [
    body('fullname').notEmpty().withMessage('Full name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({min: 6}).withMessage('Password must be at least 6 characters long'),
    body('role').notEmpty().withMessage('Role is required')
], async (req, res)=> {

    await registerAuth(req, res)
})

router.post('/login', [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({min: 6}).withMessage('Password must be at least 6 characters long'),
    body('role').notEmpty().withMessage('Role is required')
], async (req, res)=> {
    await loginAuth(req, res)
})

module.exports= router