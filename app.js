import express from "express";
import 'dotenv/config.js';
import StudentRoutes from './routers/StudentRoutes.js';


// initialize express app
const app = express();


//middleware
app.use(express.json());

// app.listen(PORT, () => {
//     console.log(`Listening to port 3000...`);
// });

try{
    app.listen(process.env.PORT || 3000, () => {
        console.log(`Listening to port ${process.env.PORT || 3000}...`)
    })
} catch (e) {
    console.log(e)
}

app.use('/student', StudentRoutes);

// app.get('/mat', async (req, res) => {
//     res.status(200).json({ message: "Jannus may bitaw"});
// });