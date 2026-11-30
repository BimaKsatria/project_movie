import mongoose from "mongoose";
const schema = new mongoose.Schema({
  title:{type:String,required:true,trim:true,maxlength:180},
  type:{type:String,required:true,enum:["movie","tv","music"]},
  description:{type:String,default:""},
  duration:{type:String,default:""},
  year:{type:Number,min:1800,max:2200},
  genre:{type:[String],default:[]},
  image:{type:String,default:""},
  fallback:{type:String,default:""},
  trailer:{type:String,default:""},
  rating:{type:Number,default:0,min:0,max:5},
  ratingCount:{type:Number,default:0,min:0},
  views:{type:Number,default:0,min:0},
  featured:{type:Boolean,default:false}
},{timestamps:true});
schema.index({title:"text",description:"text"});
schema.index({type:1,year:-1});
export default mongoose.model("Content",schema);
