const express = require("express");
const app = express();
app.get("/students", (req, res) =>{
    res.send("student List");
});
app.listen(3000, () => {
    console.log("server running on port 3000");
});