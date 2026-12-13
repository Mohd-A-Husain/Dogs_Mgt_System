const mongoose = require('mongoose')

const dogSchema = new mongoose.Schema({
  name: String,
  breed: String,
  color: String,
  image: String,
  isVaccinated: Boolean
})

const Dog = mongoose.model('Dog', dogSchema)

module.exports = Dog