// 文件路径: routes/itemRoutes.js
const express = require('express');
const router = express.Router();
// 1. 引入你刚刚写的 Model
const Item = require('../models/Item'); 

// 2. 创建一个 POST 路由来接收并保存数据
router.post('/api/items', async (req, res) => {
    try {
        // 从请求体 (req.body) 中获取前端发来的数据
        const itemData = req.body;

        // 使用 Mongoose Model 创建一条新记录
        const newItem = new Item(itemData);

        // 使用 .save() 将数据真正保存到 MongoDB
        const savedItem = await newItem.save();

        // 成功后，返回 201 Created 状态码和保存的数据
        res.status(201).json({
            success: true,
            message: "数据已成功存入 MongoDB！",
            data: savedItem
        });

    } catch (error) {
        // 如果出错（比如漏填了 required 的字段），捕获错误并返回给前端
        console.error("保存失败:", error);
        res.status(400).json({
            success: false,
            message: "保存数据失败",
            error: error.message
        });
    }
});

module.exports = router;