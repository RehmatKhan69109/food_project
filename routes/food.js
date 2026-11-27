var express =require('express')
var  router = express.Router();
var pool=require('./pool')
var upload=require('./multer')
var  {LocalStorage} = require('node-localstorage');
var localstorage = new LocalStorage('./scratch')

router.get('/food_interface', function(req, res, next) {
  var data= JSON.parse(localstorage.getItem("ADMIN"))
  try{
    if(data){
       res.render('food',{massage:''});
    }else{
        res.render("login",{massage:''});
    }   
  }catch(e){
   res.render("login",{massage:''});
 }
});


router.get('/fatch_all_category',function(req,res){
  pool.query("select * from category ",function(error,result){
    if(error){

      res.json({data:[], massage:'Error in query pleass contect to DBA'})
    }else{
      res.json({data:result,massage:"succesfully"})
    }

  });

})
router.get('/fatch_all_subcategory',function(req,res){
  pool.query("select * from subcategory where categoryid=? ",[req.query.categoryid],function(error,result){  
    if(error){
      res.json({data:[], massage:'Error in query pleass contect to DBA'})
    }else{
      res.json({data:result,massage:"succesfully"})
    }

  });

})

router.post("/submit_food", upload.single('picture'),function(req,res){
  
  pool.query("insert into food(categoryid, subcategoryid, foodname, ingridient, price, offer, status, picture) values(?,?,?,?,?,?,?,?)",[req.body.categoryid, req.body.subcategoryid, req.body.foodname, req.body.ingridient, req.body.price, req.body.offer, req.body.status, req.file.filename], function(error,result){
        
    if(error){
  
      res.render("food",{massage:"Error in query...."})
    }else{
       
      res.render("food",{massage:"succsefully"})
    }
  })
})


router.get('/display_all',function(req,res){

  pool.query( "SELECT food.*, category.*, subcategory.* FROM food, category, subcategory WHERE food.categoryid = category.categoryid AND food.subcategoryid = subcategory.subcategoryid AND category.categoryid = subcategory.categoryid",function(error,result){
    console.log(req.body)
    if(error){

     
   
      res.render("display",{ data:[],massage:"Error in query...."})
    }
      
    else{

      
      res.render('display',{data:result,massage:"succsefully"})
    }
  })
})



router.get('/edit_delete',function(req,res){

  pool.query( "SELECT food.*, category.*, subcategory.* FROM food, category, subcategory WHERE food.categoryid = category.categoryid AND food.subcategoryid = subcategory.subcategoryid AND category.categoryid = subcategory.categoryid  and  food.foodid=? ",[req.query.foodid], function(error,result){
     console.log(req.body)
    if(error){

      res.render("editdelete",{ data:[],massage:"Error in query...."})
    }
      
    else{
      
      if(result.length==1){

        res.render('editdelete',{data:result[0],massage:"succsefully"})

      }else{
        res.render('searchbyid',{data:[],massage: " food id dose not exsit"})
      }
      
    }
  })
})

router.post("/final_edit_delete",function(req,res){
if(req.body.btn =="Edit"){
  pool.query("update food set categoryid=?, subcategoryid=?, foodname=?, ingridient=?, price=?, offer=?, status=? where foodid=?",[req.body.categoryid, req.body.subcategoryid, req.body.foodname, req.body.ingridient, req.body.price, req.body.offer, req.body.status, req.body.foodid], function(error,result){
         
   
    if(error){
   
     res.redirect("/food/display_all")
    }else{
       
      res.redirect("/food/display_all")
    }
  })

 }else{
   pool.query("delete  from food where foodid=?",[req.body.foodid], function(error,result){
        console.log(req.body)
    if(error){

     res.redirect("/food/display_all")
    }else{
       
      res.redirect("/food/display_all")
    }
  })

 }
}) 

  router.get("/show_picture",function(req,res){
    
    res.render("showpicture",{data:req.query})

  })
  
  
router.post("/edit_picture", upload.single('picture'),function(req,res){
  console.log(req.body)
  pool.query("update  food  set picture=?  where foodid=?",[req.file.filename,req.body.foodid], function(error,result){
        
    if(error){
       
      res.redirect("/food/display_all")
    }else {
     res.redirect("/food/display_all")
    }
  })
})

router.get("/search_by_id", function(req,res){
 res.render("searchbyid",{massage:" "})
})

module.exports = router;