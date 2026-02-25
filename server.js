const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const itemRoutes = require('./routes/itemRoutes'); // 1. 引入你写的路由文件 [cite: 84, 99]

// 必须确保 dotenv.config() 在使用 process.env 之前调用 
dotenv.config();

const app = express();

// 中间件设置 [cite: 91]
app.use(express.json()); // 解析 JSON 格式请求体 [cite: 92]
app.use(express.urlencoded({ extended: true })); // 处理表单提交 [cite: 93]
app.use(express.static('public')); // 服务静态文件（前端页面） [cite: 95]

// 连接 MongoDB [cite: 100, 101]
// 请检查你的 .env 文件里变量名是否确实是 MONGODB_URI
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('✅ MongoDB Connected'))
    .catch(err => {
        console.error('❌ Database connection error:', err); // 数据库错误处理 [cite: 105]
    });

// 2. 挂载路由 [cite: 84]
app.use(itemRoutes);

// 3. 404 错误处理：当访问不存在的路径时 [cite: 97, 182]
app.use((req, res) => {
    res.status(404).json({ message: "Endpoint not found" });
});

// 4. 全局服务器错误处理 [cite: 98, 182]
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: "Something went wrong on the server" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});