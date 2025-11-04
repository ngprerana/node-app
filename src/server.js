const express = require('express');
const app = express();

app.get('/', (req,res) =>{
    res.send("Welcome to my simple app...!!!");
});
app.listen(3000, function() {
    console.log("app listning on port 3000");
});