const express = require("express");
const multer = require("multer");
const app = express();
const port = 3000;
const path = require("path")
const db = require("./db")

app.use(express.static("static"))
app.use("/uploads", express.static(path.join(__dirname, "uploads")))
app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.set("view engine", "ejs")
app.set("views", "views")

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/")
  },
  filename: (req, file,cb) => {
    cb(null, Date.now() + path.extname(file.originalname))
  }
})

const upload = multer({storage: storage})


let products = []



app.get("/ads", (req, res) => {
  res.json(products)  
});

app.get('/', (req, res) => {
  db.query("SELECT * FROM products", (err, rows)=> {
    let products = rows
    products.forEach((product) => {
      product.image = JSON.parse(product.image)
    })

    res.render('index', {products})
  }) 
})
app.get("/post/:id", (req, res) => {
  const postId = req.params.id
  db.query(
    `
    SELECT p.*, c.id AS commentId, c.author, c.comment
    FROM products p
    LEFT JOIN comments c ON c.post_id = p.id
    WHERE p.id = ?`,
    postId,
    (err,rows) => { 
      if (err || rows.length == 0) {
        console.log(err)
        return res.status(404).render("notfound")
      }

      let product = {
        id: rows[0].id,
        title: rows[0].title,
        description: rows[0].description,
        image: JSON.parse(rows[0].image),
        comments: rows.map((row) => {
          return {
            id: row.comment,
            author: row.author,
            comment: row.comment
          }
        })
      }
        res.render("post", { product })
    }
  )
})
app.post("/add", upload.fields([{name: "image"}]),(req, res) => {
    let data = req.body 
    data.image = req.files.image.map((file) => file.filename)
    console.log(data.image)
    data.image = JSON.stringify(data.image)
    console.log(data)
    db.query("INSERT INTO products SET ?", data, (err) => {
      res.status(201)
      console.log(err)
    res.end()
    })
})

app.get("/post/:id", (req, res) => {
  const postId = req.params.id
  if (!products[postId]) {
    return res.status(404).render("notfound")
  }
res.render("post", {product: products[postId]})

})

app.post("/comment", (req, res) => {
  let data = req.body
  console.log(data)
  db.query("INSERT INTO comments SET ?", data, (err)=> {
    console.log(err)
    res.status(201)
    res.end()
  })
})

app.use((req, res, next) => {
    res.status(404)
    res.render('notfound')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})