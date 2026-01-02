const express = require('express')
const router = express.Router()

const {
    getDev,
    getDevs,
    createDev,
    deleteDev,
    updateDev,
} = require('../controllers/developerController')

// GET all devs
router.get('/', getDevs)

// GET a single dev
router.get('/:id', getDev)

// POST a new dev
router.post('/', createDev)

// DELETE a dev
router.delete('/:id', deleteDev)

// UPDATE a dev
router.patch('/:id', updateDev)

module.exports = router
