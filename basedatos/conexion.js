const mongoose = require("mongoose")

const conexion = async ()=>{
    try{
        await mongoose.connect("mongodb+srv://Ana0112:967TxF0J2hYUVaID@redsocial.nt6wyap.mongodb.net/redsocial7a?retryWrites=true&w=majority&appName=redSocial")
        console.log("Conexion exitosa a la base de datos")
        

    }catch (error){
        console.log(error)
        throw new Error("Error a la hora de iniciar a la base de datos")

    }
}
module.exports = {
    conexion
}