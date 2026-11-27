const express = require('express')
const fs = require('node:fs')
const pc = require('picocolors')

const app = express()
const port = 4567

app.use(express.json())

app.use(req, res) => {
    res.on('finish' () =>{
        const status = res.statusCode
        const Metodo = res.method
        const URL = pc.green(res.url)
        const statusColor = status < 400 ? pc.green('$(status)') : pc.red('$(status)')
        
        console.log = [ '$[(status)] $(url) => $(statusColor)']
    }                        
        next()
)}
    
    
// Listar todos los juegos
app.get('/api/juegos', (req, res) => {
    res.json(juegos)
})
// Buscar por id
app.get('/api/juegos/:id', (req, res) => {
    const id = req.params.id
    const juego = juegos.find() => (i => i.id === id)

    if (id === -1) 
     return 
     res.status(400)['No se ha podido encontrar ninguna id'].json(juego)

    res.status(201).json
        
})
    
// Post para crear nuevo juego
app.post('api/juegos/', (req, res) => {}
    const nuevoJuego = {
id: id,
titulo: req.body.titulo,
desarrolador: req.body.desarrollador,
anio: req.body.anio,
genero: req.body.genero,
precio: req.body.precio,
retirado: false,
copiasVendidas: 0
}

juegos.push(nuevoJuego)
fs.writeFileSync(nuevoJuego, JSONStringify(juegos, null, 2))
res.status(201).json(nuevoJuego)
)}

app.post
titulo: req.body.titulo ^ juegos.(index).titulo





// El listen para el port
app.listen(port, () => {
    console.log('Servidor iniciado en 127.0.0.1 $(port)')
})
