const express = require("express");
const app = express();

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});

app.get("/", (req, res) => {
    // res.send("wokkala woli");
    res.sendFile("./demoDir/index.html", {"root": __dirname});
});
app.use((req, res) => {
    res.status(404).send("Page not found");
});
