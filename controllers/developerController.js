const Developer = require('../models/developerModel')

// GET all games
const getDevs = async (req, res) => {   // descending order // find({reps: {$gt: 10}})
  const devs = await Developer.find({}).sort({ createdAt: -1 }) 
  res.status(200).json(devs)
}

// GET a single dev
const getDev = async (req, res) => {
  const { id } = req.params

  const dev = await Developer.findById(id)

  if (!dev) {
    return res.status(404).json({ error: 'No dev found' })
  }

  res.status(200).json(dev)
}

// CREATE a new dev
const createDev = async (req, res) => {
  const { name, email, specializations, experienceYears,hourlyRate,available,certifications } = req.body

  try {
    const dev = await Developer.create({ name, email, specializations, experienceYears,hourlyRate,available,certifications })
    res.status(200).json(dev)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

// DELETE a dev
const deleteDev = async (req, res) => {
  const { id } = req.params

  const dev = await Developer.findOneAndDelete({ _id: id })

  if (!dev) {
    return res.status(400).json({ error: 'No developer found' })
  }

  res.status(200).json(dev)
}

// UPDATE a game
const updateDev = async (req, res) => {
  const { id } = req.params

  const dev = await Developer.findOneAndUpdate(
    { _id: id },
    { ...req.body }
  )

  if (!dev) {
    return res.status(400).json({ error: 'No dev found' })
  }

  res.status(200).json(dev)
}

module.exports = {
  getDevs,
  getDev,
  createDev,
  deleteDev,
  updateDev
}
