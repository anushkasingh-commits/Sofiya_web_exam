const fs = require("fs");
const express = require("express");
const mongoose = require("mongoose");
const port = 3000;
const app = express;


app.listen(port, (req, res) => {
    console.log(`server is running at port {3000}`);
})