const {Op}=require('sequelize'); const {Product}=require('../models');
async function searchSafe(req,res){ const q=typeof req.query.q==='string'?req.query.q.trim().slice(0,100):''; let products=[]; if(q) products=await Product.findAll({where:{[Op.or]:[{name:{[Op.iLike]:`%${q}%`}},{description:{[Op.iLike]:`%${q}%`}}]},order:[['createdAt','DESC']]}); res.render('search',{query:q,products:products.map(p=>p.toJSON()),username:req.session.username,searched:!!q}); }
module.exports={searchSafe};
