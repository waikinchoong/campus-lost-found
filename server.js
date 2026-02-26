const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const itemRoutes = require('./routes/itemRoutes'); 

dotenv.config();

const app = express();

// --- 中间件设置 ---
app.use(express.json()); 
app.use(express.urlencoded({ extended: true })); 
app.use(express.static('public')); 

// 连接 MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then((conn) => {
        // conn.connection 可以拿到当前连接的详细信息
        console.log(`✅ MongoDB Connected Successfully!`);
        console.log(`🌐 Host: ${conn.connection.host}`);
        console.log(`🗄️  Database Name: ${conn.connection.name}`); // 这里会显示你具体连到的库名
    })
    .catch(err => {
        console.error('❌ Database connection error:', err);
    });
    
// --- 挂载路由 ---
app.use(itemRoutes);

// --- 404 错误处理 ---
app.use((req, res) => {
    res.status(404).json({ message: "Endpoint not found" });
});

// --- 全局服务器错误处理 ---
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: "Something went wrong on the server" });
});

// --- 启动服务器 ---
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});