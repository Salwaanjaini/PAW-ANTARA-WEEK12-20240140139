const {body,query,validationResult}=require('express-validator');
const registerValidationRules=[body('username').trim().isLength({min:3,max:20}).withMessage('Username harus 3-20 karakter').isAlphanumeric().withMessage('Username cuma boleh huruf & angka'),body('email').trim().isEmail().withMessage('Format email gak valid').normalizeEmail(),body('password').isLength({min:8}).withMessage('Password minimal 8 karakter').matches(/\d/).withMessage('Password harus mengandung minimal 1 angka')];
const loginValidationRules=[body('username').trim().notEmpty().withMessage('Username wajib diisi'),body('password').notEmpty().withMessage('Password wajib diisi')];
const searchValidationRules=[query('q').optional({checkFalsy:true}).trim().isLength({max:100}).withMessage('Kata pencarian maksimal 100 karakter')];
const sanitasiDemoRules=[body('teks').trim().escape(),body('email_input').optional({checkFalsy:true}).trim().normalizeEmail()];
function handleValidationErrors(req,res,next){const errors=validationResult(req);if(!errors.isEmpty())req.validationErrors=errors.array().map(e=>e.msg);next();}
module.exports={registerValidationRules,loginValidationRules,searchValidationRules,sanitasiDemoRules,handleValidationErrors};
