import mongoose from "mongoose";

const connectDB = async() => {
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI, {
            DBName: "biblioteca",
            useNewUrlParser: true,
            useUnifiedTopology: true
        })

        console.log("Banco conectado")

        const db = conn.connection.db
        await Promise.all([
            db.createCollection("usuario").catch(() => {}),
            db.createCollection("livro").catch(() => {}),
            db.createCollection("emprestimo").catch(() => {}),
        ])
        console.log("Base criada")
    }catch(error){
        console.log("Erro ao conectar")
        process.exit(1 )
    }
}

export default connectDB