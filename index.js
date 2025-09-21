import express from 'express'
import bodyParser from 'body-parser' //it aquries the incoming post requests

import usersrouter from './routes/Users.js'
const app=express();
const PORT=5000;

app.use(bodyParser.json());  // it uses the whole json data
app.use('/Users',usersrouter)

app.get('/',(req,res)=>{
    console.log('[Test]!');

    res.send('Hello from home page')
    
})

app.listen(PORT,()=>{
    console.log(`server is running in the PORT : http://localhost:${PORT}`);
})
