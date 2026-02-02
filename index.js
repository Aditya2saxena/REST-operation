const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const { v4 : uuidv4 }=require ('uuid');
const methodOverride = require('method-override');

 
// middleware
app.use(methodOverride('_method'));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
                         // override with POST having ?_method=DELETE
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

let posts=[{
    id:uuidv4(),
    username:"aditya",
    content:"this is  today news",
},
{   id:uuidv4(),
    username:"aman",
    content:"after budget census down rapidly",
},

{
    id:uuidv4(),
    username:"rohan",
    content:"this is long visionary budget",

},
];

// route
app.get("/posts", (req, res) => {
  res.render("index.ejs",{posts});
});
app.get("/posts/new", (req, res) => {
  res.render("new.ejs");
});

app.post("/posts", (req, res) => {
    let {username,content}=req.body;
    let id=uuidv();
    posts.push({id,username,content});
                                            //   console.log(req.body);
                                              //   res.send("post requsts working");
    res.redirect("/posts");
});

app.get("/posts/:id", (req, res) => {
  let {id}=req.params;
  console.log(id);
  let post=posts.find((p)=> id===p.id);
  console.log(post);
                                            // res.send("request working");
   res.render("show.ejs" ,{post});                                         
});
app.patch("/posts/:id", (req, res) => {
    let {id}=req.params;
    let newcontent=req.body.content;
    console.log(newcontent);
    console.log(id);
     let post=posts.find((p)=> id===p.id);
     post.content=newcontent;
     console.log(post);
                                                            // res.send("patch requests working");
     res.redirect("/posts");                                                       
});

app.get("/posts/:id/edit", (req, res) => {
  let {id}=req.params;
  console.log(id);
  let post=posts.find((p)=> id===p.id);
  console.log(post);
                                            // res.send("request working");
   res.render("edit.ejs" ,{post});                                         
});
app.delete("/posts/:id", (req, res) => {
  let {id}=req.params;
  console.log(id);
  posts=posts.filter((p) => id !== p.id);
  console.log(posts);
                                                                        // res.send("Successfully delete");
  res.redirect("/posts");  
                                            
});



app.listen(port, () => {
  console.log(`listening to port:${port}`);
});
