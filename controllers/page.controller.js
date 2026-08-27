function renderHome(req,res){ if(req.session&&req.session.userId) return res.redirect('/secure-app'); return res.redirect('/login'); }
module.exports={renderHome};
