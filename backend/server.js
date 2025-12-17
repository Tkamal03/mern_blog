import express from 'express';
import mongosse from 'mongoose';
import cors from 'cors';
import bodyParser from 'body-parser';
import cookieParser from "cookie-parser";
import env from 'dotenv';
import path from "path";

import postRoutes from './routes/postNav.js';
import categoryRoutes from './routes/CategoryAPI.js';
import usersRoutes from './routes/UsersAPI.js';


// Load env variables
env.config();

const app = express();
const port = process.env.PORT || 8000;
const dbURL = process.env.DBURL;

//Middleware
app.use(bodyParser.json());
app.use(cookieParser());
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
}));

// Serve uploads folder
const __dirname = path.resolve();
app.use("/uploads", express.static(path.join(__dirname, "/uploads")));

//Connect mongoDB
mongosse.connect(dbURL, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log("✅ MongoDB connected !"))
    .catch(err => console.log(`❌ DB connection error: ${err}`));

//Define the API url and route the components
app.use('/api/posts', postRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/users', usersRoutes);


app.listen(port, () => console.log(`🚀 Server running on http://localhost:${port}`));
