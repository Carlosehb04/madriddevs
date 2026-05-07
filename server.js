import express from 'express';
import ejs from 'ejs';

const app = express();
const PORT = 3000;


app.get("/", (req,res) =>{
    res.send("Hello world");
})

app.listen(PORT,() =>{
    console.log(`Servidor corriendose en http://localhost:${PORT}`);
    
})