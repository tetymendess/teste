import mongoose from "mongoose"

const livroSchema = new mongoose.Schema({
    titullo: {type: String, required:true},
    autor: {type: String, required:true}
})

export default mongoose.model("Livro", livroSchema)