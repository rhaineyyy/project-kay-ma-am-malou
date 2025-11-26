import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import usersRouter from './routes/users.js';
import appointmentsRouter from './routes/appointments.js';
import adminRoutes from './routes/admin.js'; // Add this line

dotenv.config();
const app = express();

app.use(cors({
  origin: [/^http:\/\/localhost:\d+$/],  // allow ALL localhost ports
  credentials: true
}));

app.use(express.json());

// ROUTES
app.get('/', (req,res)=>res.json({ message:'Appointment System API running', version:'1.0.0', timestamp: new Date() }));
app.use('/api/users', usersRouter);
app.use('/api/appointments', appointmentsRouter);
app.use('/api/admin', adminRoutes); // Add this line

// ERROR HANDLING
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status||500).json({ error: err.message||'Internal server error' });
});

app.use((req,res)=> res.status(404).json({ error:'Route not found', path:req.path, method:req.method }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
