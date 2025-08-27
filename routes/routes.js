import express, { Router } from "express"
import { formularioLogin, formularioregistro,formularioOlvidepassword, registrar } from "../controller/usuarioController.js"
const router = express.Router()

router.get('/login',formularioLogin)
router.get('/registro',formularioregistro)  
router.post('/registro',registrar)  
router.get('/olvidePassword',formularioOlvidepassword)       

export default router