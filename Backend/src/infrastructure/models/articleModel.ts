import mongoose, { Schema } from "mongoose";

const articleSchema = new Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    author:{
        type:Schema.Types.ObjectId,
        ref:"users",
        required:true
    },
    image:{
        type:String,
        required:true
    },
    type:
        {
            type:String,
            required:true
        }
    ,
    likes:[
        {

            type:String,
            ref:"users"
        }
    ],
    disLikes:[
        {
            type:String,
            ref:"users"
        }
    ],
    blocks:[
        {
            type:String,
            ref:"users"
        }
    ],
    isVisible:{
        type:Boolean,
        required:true,
        default:true
    },
    date:{
        type:String,
        required:true
    }    
})

export const articleModel = mongoose.model("articles",articleSchema)