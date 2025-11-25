import express from "express";
import cors from "cors";

const app = express()
app.use(express.json ()) //casting the json a objecto js. 

//* CONFIGURACIONES POSIBLES DE CORS
//app.use(cors())//permito todos los origenes, todos los clientes que peticionen y tendrá que responderles. 
//app.use(cors({origin:'*'}))
//app.use(cors({origin:'http://127.0.0.1:5500'}))//permite solo este cliente

const allowOrigins =[
    'http://127.0.0.1:5500',
    'http://127.0.0.1:5500',
    'https://mitienda.com'
]


app.use(cors({
    origin:(origin, callback) =>{
        if(!origin || allowOrigins.includes()) callback(null,true)
        else callback(new Error('Origen no permitido por CORS'), false)    
        }       
}))

const PORT = 3001
app.get("/", (req, res) =>{
 res.send(`<h1 style="text-align:center; color:blue;"> 🚀😎🥸Corrinedo en el Puerto ${PORT} </h1>`)
})
app.get("/inicio", (req, res) =>{
 res.send(`<h1 style="text-align:center; color:blue;"> 🚀😎Hola desde el /inicio </h1>`)
})
//*la ruta 404
app.use((req, res) =>{
    res.status(404).send(`<h1 style="text-align:center; color:red;"> ERROR 404</h1>`)
})

app.listen(PORT, console.log('Corriendo 🚀'))
