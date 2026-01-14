import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

const posts = [];

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("home.ejs", { posts });
});

app.get("/new", (req, res) => {
  res.render("new-post.ejs");
});

app.get("/edit/:index", (req, res) => {
  const index = Number(req.params.index);

  if (!posts[index]) {
    return res.status(404).send("Post not found");
  }
  const post = posts[index];
  res.render("edit.ejs", { post, index });
});

app.post("/update/:index", (req, res) => {
  const index = Number(req.params.index);

  if (!posts[index]) {
    return res.status(404).send("Post not found");
  }
  posts[index] = {
    title: req.body.title,
    author: req.body.author,
    content: req.body.content,
  };

  res.redirect("/");
});

app.post("/publish", (req, res) => {
  const post = {
    title: req.body.title,
    author: req.body.author,
    content: req.body.content,
  };
  posts.unshift(post);
  res.redirect("/");
});

app.post("/delete/:index", (req, res) => {
  const index = Number(req.params.index);
  posts.splice(index, 1);
  res.redirect("/");
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
