import mongoose from "mongoose";
import Favorite from "../models/Favorite.js";
import Content from "../models/Content.js";
export async function listFavorites(req,res,next){
 try{const favorites=await Favorite.find({user:req.user._id}).populate("content").sort({createdAt:-1});res.json({favorites});}catch(e){next(e);}
}
export async function addFavorite(req,res,next){
 try{
  const {contentId}=req.body;
  if(!mongoose.isValidObjectId(contentId))return res.status(400).json({message:"contentId tidak valid"});
  if(!(await Content.exists({_id:contentId})))return res.status(404).json({message:"Konten tidak ditemukan"});
  const favorite=await Favorite.findOneAndUpdate({user:req.user._id,content:contentId},{$setOnInsert:{user:req.user._id,content:contentId}},{upsert:true,new:true}).populate("content");
  res.json({message:"Konten tersimpan di favorit",favorite});
 }catch(e){next(e);}
}
export async function removeFavorite(req,res,next){
 try{
  if(!mongoose.isValidObjectId(req.params.contentId))return res.status(400).json({message:"contentId tidak valid"});
  await Favorite.findOneAndDelete({user:req.user._id,content:req.params.contentId});
  res.json({message:"Konten dihapus dari favorit"});
 }catch(e){next(e);}
}
