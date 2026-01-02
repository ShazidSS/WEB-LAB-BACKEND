const Player = require('../models/playerModel')

// GET all players
const getPlayers = async (req, res) => {   // descending order // find({reps: {$gt: 10}})
  const players = await Player.find({}).sort({ createdAt: -1 }) 
  res.status(200).json(players)
}

// GET a single dev
const getPlayer = async (req, res) => {
  const { id } = req.params

  const player = await Player.findById(id)

  if (!player) {
    return res.status(404).json({ error: 'No player found' })
  }

  res.status(200).json(player)
}

// CREATE a new player
const createPlayer = async (req, res) => {
  const { name, email, age, membershipLevel,active} = req.body
    const joinDate= new Date().toISOString();

  try {
    const player = await Player.create({ name, email, age, membershipLevel,joinDate,active})
    res.status(200).json(player)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

// DELETE a player
const deletePlayer = async (req, res) => {
  const { id } = req.params

  const player = await Player.findOneAndDelete({ _id: id })

  if (!player) {
    return res.status(400).json({ error: 'No Player found' })
  }

  res.status(200).json(player)
}

// UPDATE a player
const updatePlayer = async (req, res) => {
  const { id } = req.params

  const player = await Player.findOneAndUpdate(
    { _id: id },
    { ...req.body }
  )

  if (!player) {
    return res.status(400).json({ error: 'No dev found' })
  }

  res.status(200).json(player)
}

module.exports = {
  getPlayers,
  getPlayer,
  createPlayer,
  deletePlayer,
  updatePlayer
}
