const express = require('express')
const app = express()

app.get('/about', (Request, response) => {
  response.sendFile(__dirname + '/views/about.html')
})
app.get('/homepage', (request, response) => {
  console.log('homepage routes')

  response.sendFile(__dirname + '/views/homepage.html')
})
app.get('/test', (request, response) => {
  response.send('<p>Success!</p>')
})
app.use(express.static('public'))

app.listen(3000)
