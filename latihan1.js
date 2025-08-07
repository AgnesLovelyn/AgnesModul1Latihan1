const express = require("express") // memanggil library express js
const bodyParser = require("body-parser") // memanggil library body-parser
const cors = require("cors") // memanggil library cors
const app = express() //implementasi express

// penggunaan body-parser untuk ekstrak data request berformat JSON
app.use(bodyParser.json())

// penggunaan body-parser untuk ekstrak data request dari body
app.use(bodyParser.urlencoded({extended: true}))

// penggunaan cors agar end point dapat diakses oleh cross platform
app.use(cors())

app.post("/kubus", (req,res) => {
    let sisi = Number(req.body.sisi) 

    let luas = 6 * sisi * sisi
    let volume = sisi * sisi * sisi

    let response = {
        bangun: "kubus",
        sisi,
        luaspermukaan: luas,
        volume: volume
    
    }
    res.json(response)
})
app.post("/balok", (req,res) => {
    let panjang  = Number(req.body.panjang) 
    let lebar  = Number(req.body.lebar) 
    let tinggi = Number(req.body.tinggi) 

    let luas = 2 * (panjang * lebar + panjang * tinggi + lebar * tinggi) 
    let volume = panjang * lebar * tinggi
    
    let response = {
        bangun : "balok",
        panjang,
        lebar,
        tinggi,
        luaspermukaan: luas,
        volume: volume
    }
    res.json(response)
})
app.post("/tabung", (req,res) => {
    let jari = Number(req.body.jari) 
    let tinggi  = Number(req.body.tinggi) 
    let phi = 3.14

    let luas = 2 * phi * jari * (jari + tinggi)
    let volume = phi * jari * jari * tinggi

    let response = {
        bangun : "tabung",
        jari,
        tinggi,
        luaspermukaan: luas,
        volume: volume
    }
   res.json(response)
})
app.post("/bola", (req,res) => {
    let jari = Number(req.body.jari) 
    let phi = 3.14

    let luas = 4 * phi * jari * jari
    let volume = (4/3) * phi * jari * jari
    let response = {
        bangun : "bola",
        jari,
        luaspermukaan: luas,
        volume: volume

    }
    res.json(response)
})
// menjalankan server pada port 8000
app.listen(8000, () => {
console.log("Server run on port 8000");
})
