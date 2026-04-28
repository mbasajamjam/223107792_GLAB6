const express = require("express");
const app = express();

app.use(express.urlencoded({extented:true}));

app.get("/",(req,res)=>{
    res.send(`
          <form action="/protectaccess" method="post"> 
<fieldset> 
<input type="text" name="name" /> 
Name <br /> 
<input type="text" name="pw" /> 
Password <br /> 
<input type="text" name="IDnumber" /> 
ID number <br /> 
<input type="submit" /> 
</fieldset> 
</form> 
        
        `)
})

app.post("/submit",(req,res)=>{
    const{name,pw,IDnumber}=req.body;

    if(name==null){
        console.log("the name tab is empty")
           if(isNaN(name)){
            res.send("Error.The name only contains numbers")
        }
        if(pw.length<10){
        res.send("The password is too short")
         }
        if(IDnumber.length<12){
        res.send("Error.ID number is too short")
        }
        if(!/^\d{3}-\d{3}-\d{3}$/.test(IDnumber)){
        res.send("Error. The ID number should contain dashes after every 3 numbers")
        }
        if(IDnumber.includes('.')){
        res.send("Error.ID number should not contain dots")
        }
    }
    
    else{
        res.send(`<p style="color:green;">Successful</p>`)
        res.send(`<p> Name:${name} , Password: ${pw} , ID number:${IDnumber}</p>`)
        const ID = IDnumber.replace(/-/g, "");
        res.send(`ID:${ID}`)
    }

});

app.listen(3000,()=>{
    console.log("server running on http://localhost:3000");
})