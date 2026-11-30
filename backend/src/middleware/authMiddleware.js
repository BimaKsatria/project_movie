import jwt from "jsonwebtoken";
import User from "../models/User.js";
export async function requireAuth(req,res,next){
 try{
  const [scheme,token]=(req.headers.authorization||"").split(" ");
  if(scheme!=="Bearer"||!token) return res.status(401).json({message:"Silakan login terlebih dahulu"});
  const payload=jwt.verify(token,process.env.JWT_SECRET);
  const user=await User.findById(payload.sub);
  if(!user) return res.status(401).json({message:"Akun tidak ditemukan"});
  req.user=user; next();
 }catch{return res.status(401).json({message:"Token tidak valid atau sudah kedaluwarsa"});}
}
export function requireAdmin(req,res,next){
 if(req.user?.role!=="admin") return res.status(403).json({message:"Hanya admin yang boleh melakukan aksi ini"});
 next();
}
