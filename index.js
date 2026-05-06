const express=require('express');
const app=express();
const port=8080;
const path=require('path');
const { v4: uuidv4 } = require('uuid');
const methodOverride = require('method-override')
// uuidv4();-->this is a id we will use this when need to create id
app.use(express.urlencoded({extended:true}));
app.use(methodOverride('_method'));
app.use(express.json());
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));
app.use(express.static(path.join(__dirname,"public")));
// Serve static files (HTML, CSS, JavaScript, images) from the "public" folder

let posts=[{
    id:uuidv4(),
    username:"sneha naik",
    content:"SDE1 in oracle"
},
{
    id:uuidv4(),
    username:"sneha A naik",
    content:"SDE1 in NOKIA"
},
{
    id:uuidv4(),
    username:"sneha Ar naik",
    content:"SDE1 in JUSPAY"
},
{
    id:uuidv4(),
    username:"sneha Aru naik",
    content:"SDE1 in Samsung"
}]
app.get('/posts',(req,res)=>{
    // res.send("serving files well...") to render this create ejs file
    res.render("index",{posts})
})
app.get('/posts/new',(req,res)=>{
    res.render("new")
})
app.post('/posts',(req,res)=>{
    let {username,content}=req.body
    let id=uuidv4();
    posts.push({id,username,content});
    res.redirect('/posts')
})
//api to get specific id
app.get('/posts/:id',(req,res)=>{
    let {id} =req.params
    let post=posts.find((p)=>id===p.id)
    res.render("show",{post})

})

app.patch('/posts/:id',(req,res)=>{
    let {id} = req.params;
    let newContent = req.body.content;

    let post = posts.find((p)=> id === p.id);

    post.content = newContent;

    res.redirect('/posts');
})
app.get('/posts/:id/edit',(req,res)=>{
    let {id} =req.params
    let post=posts.find((p)=>id===p.id)
    res.render("edit",{post})
    
})
app.delete("/posts/:id", (req, res) => {

    let { id } = req.params;

    posts = posts.filter((p) => id !== p.id);

    res.redirect("/posts");
});

app.listen(port,()=>{
    console.log(`app listening to port http://localhost:${port}`);
});