import mongoose, { model, models, Schema } from "mongoose";


export interface Inote{
    name:string,
    note:string
}

const noteSchema = new Schema<Inote>({
  name: {
    type: String,
    required: true,
  },
  note: {
    type: String,
    required: true,
  },
},{
    // The timestamps option tells mongoose to assign createdAt and updatedAt fields to your schema.
    timestamps:true
});



export default models.notes || model <Inote> ('notes',noteSchema)


// models is like a registry 
// it stores all the model names to prevent repeatation   