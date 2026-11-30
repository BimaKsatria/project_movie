import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
const tokenFor=(user)=>jwt.sign({sub:user._id.toString()},process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRES_IN||"7d"});
export async function register(req,res,next){
 try{
  const {name,email,password}=req.body;
  if(!name?.trim()||!email?.trim()||!password) return res.status(400).json({message:"Nama, email, dan password wajib diisi"});
  if(password.length<8) return res.status(400).json({message:"Password minimal 8 karakter"});
  const normalized=email.trim().toLowerCase();
  if(await User.findOne({email:normalized})) return res.status(409).json({message:"Email sudah terdaftar"});
  const user=await User.create({name:name.trim(),email:normalized,passwordHash:await bcrypt.hash(password,12)});
  res.status(201).json({message:"Registrasi berhasil",token:tokenFor(user),user});
 }catch(e){next(e);}
}
export async function login(req,res,next){
 try{
  const {email,password}=req.body;
  if(!email?.trim()||!password) return res.status(400).json({message:"Email dan password wajib diisi"});
  const user=await User.findOne({email:email.trim().toLowerCase()}).select("+passwordHash");
  if(!user||!(await bcrypt.compare(password,user.passwordHash))) return res.status(401).json({message:"Email atau password salah"});
  res.json({message:"Login berhasil",token:tokenFor(user),user});
 }catch(e){next(e);}
}
export function me(req,res){res.json({user:req.user});}
