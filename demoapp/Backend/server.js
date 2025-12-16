import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import 'dotenv/config.js';
import connectDB from './connection.js';
import userRoutes from './routes/userRoute.js'
import petRoutes from './routes/petRoute.js'
import adoptionRoute from './routes/adoptionRoute.js'
import adminRoute from './routes/adminRoutes.js'


const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cookieParser());

const corsOptions = {
    origin: 'http://localhost:5173',
    credentials: true
};
app.use(cors(corsOptions));

app.use('/api/v1/user', userRoutes)
app.use('/api/v1/pet', petRoutes)
app.use('/api/v1/adoption', adoptionRoute)
app.use('/api/v1/admin', adminRoute)

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Application listening on Port ${PORT}`);
        });
    })
    .catch(err => {
        console.error("Server startup aborted due to database connection failure.");
    });