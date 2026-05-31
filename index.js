const express=require("express");
const path=require("path");
const methodoverride=require("method-override");
const {v4:uuidv4}=require("uuid");
const app=express();
const port=8080;
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(methodoverride("_method"));
let posts=[
    {
        username:"Apna college",
        content:"Hardwork is the key of the sucess",
        id:uuidv4(),
    },
    {
        username: "Raj gupta",
        content:"You should do hard workkkk.",
        id:uuidv4(),
    },
    {
        username: "Shradha khapra",
        content: "Do hard work",
        id:uuidv4(),
    }
];
app.listen(port,()=>{
    console.log(`Listening on the port ${port}`);
})
app.get("/posts",(req,res)=>{
   res.render("index.ejs",{posts});
})
app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
})
app.post("/posts",(req,res)=>{
    let {username,content}=req.body;
    let id=uuidv4();
    posts.push({
        username,content,id
    })
    res.redirect("/posts");
});
app.get("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((p)=>(id===p.id));
    console.log(id);
   res.render("detailpost.ejs",{post});
})
app.patch("/posts/:id",(req,res)=>{
     let {id}=req.params;
     let post=posts.find((p)=>(id===p.id));
     let newContent=req.body.content;
     post.content=newContent;
     res.redirect("/posts");
})
app.get("/posts/:id/edit",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((p)=>(id===p.id));
    res.render("edit.ejs",{post});
})
app.delete("/posts/:id",(req,res)=>{
    let {id}=req.params;
     posts=posts.filter((p)=>(id!=p.id));
     res.redirect("/posts");
})