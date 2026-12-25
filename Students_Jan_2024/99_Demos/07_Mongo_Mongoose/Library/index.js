// import libraries
const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')

// load the .env file into process.env memory
dotenv.config()

// start the app object
const app = express()

// tell app how to read bodies
app.use(express.json())

// define PORT
const PORT = process.env.PORT || 3000;

// connect with MongoDB
const connectionString = process.env.MONGODB_URI

mongoose.connect(connectionString)
.then(function(){console.log('Success: Connected to MongoDB')})
.catch(function(grr){console.log('Error connecting to MongoDB', grr)})

const BookModel = require('./models/bookModel')

// routes 
app.get('/', function(req, res){
  res.send('You  have reached the Mongoose Demo Server')
})

// create a book - POST / CREATE
app.post('/books', function(req, res){
  // data comes in through req.body, destructure it
  let { title, author, category, year } = req.body;

  // check quality of the database
  if(title && author && category && year) {
    // then I'll save to mongo
    //    first create book object
    let bookObject = { title: title, author, category, year }

    // create book document in the database under Books collection
    BookModel.create(bookObject)
       // success
    .then(function(createdBook){
      res.status(201).json({ok: true, message: 'Book created', book: createdBook})
    })
       // failure
    .catch(function(grr){
      res.status(400).json({ok: false, message: 'Error: Book creation failed', grr})
    })
  } else {
    // throw a fit
    res
      .status(400)
      .json({ ok: false, message: "Error: creating book in database"})
  }
})

// get a book - GET / READ 
app.get('/books', function(req, res){
  // 1. request the db
  BookModel.find({})
  .then(function(data){
    // 2. send the data to the client
    res.json(data)
  })
  .catch(function(err){
    res.status(400).json({ok: false, message: "Error getting data from DB", err: err})
  })
})

// delete a book - DELETE (HTTP Method aka HTTP Verb)
app.delete('/books/:id', function(req, res){

  // 0. Find which book to delete (get the id of the Book)
  let idOfBookToBeDeleted = req.params.id;
  
  // 1. Send a delete request to the MongoDB
  // BookModel.findByIdAndDelete(idOfBookToBeDeleted)
  BookModel.deleteOne({_id: idOfBookToBeDeleted})
  // 2. If successful, confirm to the client that it was deleted
  .then(function(data){
    res.json({ok: true, message: `Success: ${idOfBookToBeDeleted} successfully deleted.`, data})
  })
  // 3. If fail, inform the clinet with a status code and message
  .catch(function(err){
    res.status(404).json({
      ok: false, 
      message: `Failure: Book with id ${idOfBookToBeDeleted} not found.`,
      err
    })
  })

})

// update a book - PUT (HTTP Method)
app.put('/books/:id', function(req, res){
  // 1. find the Book and update
  // 2. report any errors
})


// listen to the app
app.listen(PORT, function(){
  console.log(`API Server is running on port ${PORT}`)
})

