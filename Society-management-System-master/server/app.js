import express from 'express';
import dotenv from 'dotenv';
import connectDb from './db/config.js';
import authRoutes from './routes/auth.routes.js';
import roleRoutes from './routes/role.routes.js';
import flatRoutes from './routes/flat.routes.js';
import UserRoutes from './routes/user.routes.js';
import cookieParser from 'cookie-parser';
import visitorsRoutes from './routes/visitors.routes.js';
import { Server } from 'socket.io';
import http from 'http';
import cors from 'cors';
const app = express();

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: 'http://localhost:5173',
  },
});
app.use(express.json());

app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  })
);

dotenv.config();
app.use(cookieParser());

//NOTE  function to connect with mongodb

app.get('/health', (req, res) => {
  res.send('Health is ok.');
});

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1', UserRoutes);
app.use('/api/v1/roles', roleRoutes);
app.use('/api/v1/flats', flatRoutes);
app.use('/api/v1', visitorsRoutes);

const userConnectionDetails = new Map();

console.log(userConnectionDetails)

//socket .io connection
io.on('connection', (socket) => {
  console.log('a user connected');
  console.log(socket.id);
  socket.on('register_user', (userId)=>{
   userConnectionDetails.set(userId , socket.id)
   console.log(userConnectionDetails)
  })

 socket.emit('complaint' , "water leakage issue")
 socket.emit('notice' , "pay you bill in 10 days")
});


//
// io.emit('complaint' , 'hello from the server')

app.on('connection', () => {
  console.log('connected');
});

server.listen(3000, () => {
  console.log('server is runnings on port 3000 ');
  connectDb();
});

//deployment client + back
