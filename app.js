const express = require('express');
const app = express();

app.get('/', (req,res) => {
    res.send('Hello Guyzzz Welcome to Devops');
});

app.listen(3000, () => console.log('Server is Running at 3000'));