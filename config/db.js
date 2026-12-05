const mongoose = require('mongoose')

const connectionString = mongoose.connect(process.env.connectionString).then(()=>{
    console.log("MongoDB Connected...");
})
.catch((err)=>{
    console.log("MongoDB Connection Error"+err);
})