const { Op } = require('sequelize');
const { Product } = require('../models');
function renderSecureApp(req,res,extra={}){ return res.render('secure-app',{username:req.session.username,query:'',products:[],message:null,...extra}); }
function normalizeInput(v){ return typeof v==='string' ? v.trim().slice(0,100) : ''; }
async function secureHome(req,res){ return renderSecureApp(req,res); }
async function secureSearch(req,res){
  const query=normalizeInput(req.query.q); let products=[]; let message=null;
  if(query){ products=await Product.findAll({where:{[Op.or]:[{name:{[Op.iLike]:`%${query}%`}},{description:{[Op.iLike]:`%${query}%`}}]},order:[['createdAt','DESC']],limit:50}); message=`Menampilkan ${products.length} produk untuk pencarian tersebut.`; }
  return renderSecureApp(req,res,{query,products:products.map(p=>p.toJSON()),message});
}
async function secureEcho(req,res){ const input=normalizeInput(req.query.input); return renderSecureApp(req,res,{query:input,message:input?'Input diproses server dan ditampilkan menggunakan escaping EJS.':null}); }
module.exports={secureHome,secureSearch,secureEcho};
