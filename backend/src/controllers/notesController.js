import Note from "../models/Note.js"



export const getAllNotes = async (req,res) =>{
  
    try {
         const notes = await Note.find().sort({createdAt:-1}) //newst first
         res.status(200).json(notes)
    } catch (error) {
        console.error("Erro in getAllNotes controller", error)
        res.status(500).json({message:"Internal Server Error"})
    }
 }

  export const getNoteById = async (req,res) =>{
     try {
         const note = await Note.findById(req.params.id)
         if(!note) return res.status(404).json({message:"Note not found"})
         res.json(note)    
     } catch (error) {
            console.error("Erro in getNoteById controller", error)
         res.status(500).json({message:"Internal Server Error"})
     }
  }

 export const CreateNote = async (req,res) => {
     try {
         const {title, content} = req.body;
         const note = new Note({title, content})

        const savedNote =  await note.save()
        res.status(201).json(savedNote)
     } catch (error) {
         console.error("Erro in CreateNote controller", error)
        res.status(500).json({message:"Internal Server Error"})
     }
 }
 

 export const updateNote = async (req,res) => {
     try {
        const {title, content} = req.body
        const updatedNote = await Note.findByIdAndUpdate(req.params.id, {title, content},
            {new:true}
        )

        if(!updatedNote) return res.status(404).json({message:"Note not found"})
        res.status(200).json(updatedNote)



     } catch (error) {
              console.error("Erro in updateNote controller", error)
        res.status(500).json({message:"Internal Server Error"})
     }
 }

 export const deleteNote = async (req,res) => {
      try {
        const {title, content} = req.body
        const deletedNote = await Note.findOneAndDelete(req.params.id, {title, content})
        if(!deletedNote) return res.status(404).json({message:"Note not found"})
          
        res.status(200).json({message:"Note deketed successfully"})

      } catch (error) {
        
              console.error("Erro in deletedNote controller", error)
        res.status(500).json({message:"Internal Server Error"})
      }
}