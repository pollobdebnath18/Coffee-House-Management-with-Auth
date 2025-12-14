const express = require("express");
const cors = require("cors");
const app = express();
const port = process.env.PORT || 3000;

app.use(cors()); // access to another port
app.use(express.json()); // to send data with json format

app.get("/", (req, res) => {
  res.send("This is Coffee House Management");
});

app.listen(port , ()=>{
    console.log(`Coffee server is running on port, ${port}`);
})