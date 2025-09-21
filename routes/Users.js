import express from 'express'
const router=express.Router();

const users=[
    {
        name:"jhon ",
        lastname :"balaji",
        age:"47"
    
    },
    {
   
    }
]

router.get('/',(req,res)=>{
    console.log(users);
    res.send('hello');
})

export default router