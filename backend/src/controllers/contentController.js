import mongoose from "mongoose";
import Content from "../models/Content.js";
import Review from "../models/Review.js";
import Favorite from "../models/Favorite.js";
export async function listContents(req,res,next){
 try{
  const {type,search,genre,featured}=req.query; const filter={};
  if(type&&["movie","tv","music"].includes(type)) filter.type=type;
  if(genre) filter.genre=genre;
  if(featured==="true") filter.featured=true;
  if(search?.trim()) filter.$text={$search:search.trim()};
  const contents=await Content.find(filter).sort({createdAt:-1});
  res.json({count:contents.length,contents});
 }catch(e){next(e);}
}
export async function getContent(req,res,next){
 try{
  if(!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({message:"ID konten tidak valid"});
  const content=await Content.findByIdAndUpdate(req.params.id,{$inc:{views:1}},{new:true});
  if(!content) return res.status(404).json({message:"Konten tidak ditemukan"});
  const reviews=await Review.find({content:content._id}).populate("user","name").sort({createdAt:-1});
  res.json({content,reviews});
 }catch(e){next(e);}
}
export async function createContent(req,res,next){
 try{const content=await Content.create(req.body);res.status(201).json({message:"Konten berhasil ditambahkan",content});}catch(e){next(e);}
}
export async function updateContent(req,res,next){
 try{
  const content=await Content.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});
  if(!content)return res.status(404).json({message:"Konten tidak ditemukan"});
  res.json({message:"Konten berhasil diperbarui",content});
 }catch(e){next(e);}
}
export async function deleteContent(req,res,next){
 try{
  const content=await Content.findByIdAndDelete(req.params.id);
  if(!content)return res.status(404).json({message:"Konten tidak ditemukan"});
  await Promise.all([Review.deleteMany({content:content._id}),Favorite.deleteMany({content:content._id})]);
  res.json({message:"Konten berhasil dihapus"});
 }catch(e){next(e);}
}
