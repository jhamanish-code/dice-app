const express = require("express");
const app = express();

const port = 8888;

app.set("view engine", "ejs");

app.get("/", (req, res) => {
    res.render("rolldice.ejs");

app.get("/rolldice", )

});
app.listen(port, ()=> {
    console.log(`listening on the port ${port}`);
});