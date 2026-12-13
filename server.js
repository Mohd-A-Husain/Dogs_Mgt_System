const dotenv = require('dotenv')
dotenv.config()

const mongoose = require('mongoose')
const express = require('express')
const morgan = require('morgan')
const methodOverride = require('method-override')
const Dog = require('./models/dog.js')

const app = express()

mongoose.connect(process.env.MONGODB_URI)

mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name} 🐶`)
})

app.use(morgan('dev'))
app.use(express.urlencoded({ extended: false }))
app.use(express.static('public'))
app.use(methodOverride('_method'))

// Home
app.get('/', (req, res) => {
  res.render('home.ejs')
})

// INDEX
app.get('/dogs', async (req, res) => {
  const allDogs = await Dog.find()
  res.render('dogs/index.ejs', { dogs: allDogs })
})

// NEW
app.get('/dogs/new', (req, res) => {
  res.render('dogs/new.ejs')
})

// CREATE
app.post('/dogs', async (req, res) => {
  if (req.body.isVaccinated === 'on') {
    req.body.isVaccinated = true
  } else {
    req.body.isVaccinated = false
  }

  await Dog.create(req.body)
  res.redirect('/dogs')
})

// SHOW
app.get('/dogs/:dogId', async (req, res) => {
  const foundDog = await Dog.findById(req.params.dogId)
  res.render('dogs/show.ejs', { dog: foundDog })
})

// EDIT
app.get('/dogs/:dogId/edit', async (req, res) => {
  const foundDog = await Dog.findById(req.params.dogId)
  res.render('dogs/edit.ejs', { dog: foundDog })
})

// UPDATE
app.put('/dogs/:dogId', async (req, res) => {
  if (req.body.isVaccinated === 'on') {
    req.body.isVaccinated = true
  } else {
    req.body.isVaccinated = false
  }

  await Dog.findByIdAndUpdate(req.params.dogId, req.body)
  res.redirect('/dogs')
})

// DELETE
app.delete('/dogs/:dogId', async (req, res) => {
  await Dog.findByIdAndDelete(req.params.dogId)
  res.redirect('/dogs')
})

app.listen(3000, () => {
  console.log('Listening on port 3000')
})