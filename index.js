const express = require('express');
const mongoose = require('mongoose');
const router = require('./routes');
const session = require('express-session');
const { checkAuth } = require('./utils/auth');

require('dotenv').config();

const app = express()

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect(`mongodb+srv://${process.env.MONGO_USER}:${process.env.MONGO_PASSWARD}@cluster0.5ib4wnz.mongodb.net/?retryWrites=true&w=majority`)
    .then(res => {
        console.log("connected to mongo")
    })
    .catch(err => {
        console.log(err)
    })

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: true,
    saveUninitialized: true
}))

app.set('view engine', 'ejs')

app.use(checkAuth)

app.use(router)



app.listen(3000, () => {
    console.log('Listening to port 3000')
})