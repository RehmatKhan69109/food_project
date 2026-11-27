var express = require('express');
var  router=express.Router();
var pool=require("./pool");
var  {LocalStorage} = require('node-localstorage');
var localstorage = new LocalStorage('./scratch')
 

router.get("/login_page", function(req,res){
      var data= JSON.parse(localstorage.getItem("ADMIN"))
      try{
        if(data){
          res.render("deshbord",{data:data});
      } else{
        res.render("login",{massage:''});
      }
      }catch(e){
        
         res.render("login",{massage:''});
      }
    
})

router.post("/check_admin_login", function(req,res){
    pool.query(" select * from admin where (emailid=? or mobileno=?) and password=?",[req.body.emailid,req.body.mobileno,req.body.password],function(error,result){

        if(error){
            
            res.render("login",{massage:"server error"})
        }else{
           if(result.length==1){
           localstorage.setItem("ADMIN", JSON.stringify(result[0]));
             res.render("deshbord",{data:result[0]})
           }else{
             res.render("login",{massage:"server error"})
           }
        }
    })

    
})
  
router.get("/logout",function(req,res){
    localstorage.clear()
    res.redirect("/login/login_page")
})
module.exports=router;