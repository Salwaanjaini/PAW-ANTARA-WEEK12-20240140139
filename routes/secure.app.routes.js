const express=require('express');
const requireAuth=require('../middlewares/auth.middleware');
const {secureHome,secureSearch,secureEcho}=require('../controllers/secure.app.controller');
const router=express.Router();
router.get('/secure-app',requireAuth,secureHome);
router.get('/secure-app/search',requireAuth,secureSearch);
router.get('/secure-app/echo',requireAuth,secureEcho);
module.exports=router;
