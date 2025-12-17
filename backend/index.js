const express = require('express')
const { connectDB } = require('./db');
const { route } = require('./Routes/CreateUser');
const display = require("./Routes/DisplayData")
const cors = require("cors");
const cookieParser = require("cookie-parser");


const app = express()
const port = 5000
//Allows frontend to talk with backend
app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));

app.use(express.json());

connectDB();
app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.use("/api", route);
app.use("/api", display);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
