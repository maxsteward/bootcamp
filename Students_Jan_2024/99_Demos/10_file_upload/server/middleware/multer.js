// file receiving module on server
const multer = require('multer')
// file management module
const path = require('path')

module.exports = multer({
  storage: multer.diskStorage({dest: 'uploads/'}) 
  // fileFilter: (req, file) => {
  //   let ext = path.extname(file.originalname)
  //   if(ext != '.jpg' && ext != '.png' && ext != '.jpeg') {
  //     throw new Error('Unsupported file type')
  // }
})

