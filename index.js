import express from "express";
import bodyParser from "body-parser";
import pg from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const db = new pg.Client({
  user: process.env.DB_USER,
  port: process.env.DB_PORT,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  host: process.env.DB_HOST
});

db.connect();

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

let items = [
  { id: 1, title: "Buy milk" },
  { id: 2, title: "Finish homework" },
];


app.get("/", async(req, res) => {
  try {
    const result = await db.query("SELECT * FROM items ORDER BY id ASC");
  items = result.rows;
  res.render("index.ejs", {
    listTitle: "Today",
    listItems: items,
  });
  } catch (error) {
    console.log(error);
  }
  
});

app.post("/add", async (req, res) => {
  try {
    const item = req.body.newItem;
  if(item.length!=0){
  await db.query("INSERT INTO items (task) VALUES($1)",[item]);
};
  res.redirect("/");
  } catch (error) {
    console.log(error);
  }
  
});

app.post("/edit",async (req, res) => {
  try {
      const id = req.body.updatedItemId;
  const updatedTask = req.body.updatedItemTitle;
  await db.query("UPDATE items SET task = $1 WHERE id = $2",[updatedTask,id]);
  res.redirect("/");
  } catch (error) {
    console.log(error);
  };

});

app.post("/delete",async (req, res) => {
  try {
      const delItem = req.body.deleteItemId;
  await db.query("DELETE FROM items WHERE id = $1",[delItem]);
  res.redirect("/");
  } catch (error) {
    console.log(error);
  };

});

app.listen(port, () => {
  console.log(`Server running on port http://localhost:${port}`);
});
