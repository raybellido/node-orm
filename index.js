import express from "express"
import router from "./routes/routes.js"
import db from "./config/db.js"

const app = express()
const Port = 3000
app.use(express.urlencoded({extended:true}))

try {
  await db.authenticate();
  await db.sync();
  console.log("✅ Conexión correcta a la base de datos");
} catch (error) {
  console.error("❌ Error al conectar a la BD:", error);
}

app.set('view engine','pug')
app.set('views','./views')

app.use(express.static('public'))

app.use('/auth',router)
//habilitar pug

app.listen(Port,()=>{
    console.log(`esta funcionando en el puerto ${Port}`)
})