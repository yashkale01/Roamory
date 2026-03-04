const express= require('express')
const { body }= require('express-validator')
const { getPlanners } = require('../controllers/plannerController')
const { getUsers } = require('../controllers/adminController')

const router= express.Router()

router.get('/admin', async (req, res)=> {
    await getAdmin(req, res);
})

router.put('/admin/:adminId', [
    body('fullname').notEmpty().withMessage('Full name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({min: 6}).withMessage('Password must be at least 6 characters long'),
], async (req, res)=> {
    await updateAdmin(req, res);
})

router.get('/admin/users', async (req, res)=> {
    await  getUsers(req, res);
})

router.get('/admin/planners', async (req, res)=> {
    await getPlanners(req, res);
})



router.delete('/admin/:adminId', async (req, res)=> {
    await removeAdmin(req, res);
})

module.exports= router;