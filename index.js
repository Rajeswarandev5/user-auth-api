const express = require('express');
const mongoose = require('mongoose');
const app = express();
const cors = require("cors");
const dotenv = require('dotenv');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');

const port = process.env.PORT || 5000;

dotenv.config();

app.use(express.json());
app.use(cors({origin:"*"}));

mongoose.connect(process.env.MONGO_URI)
.then(()=>{console.log('mongodb connected')})
.catch((err) => {
    console.error(err);
})

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);


app.listen(port, () => {
    console.log(`server is running on the port is ${port}`)
} )