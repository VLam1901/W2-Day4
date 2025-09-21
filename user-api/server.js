const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

// Middleware để đọc JSON và CORS
app.use(express.json());
app.use(cors({
  origin: 'http://localhost:3000', // Next.js frontend
  credentials: true
}));

// Biến để quản lý ID tự động tăng
let nextId = 4; 

// Dữ liệu mẫu với ID
let users = [
  {
    id: 1,
    name: 'Nguyễn Văn A',
    email: 'nguyenvana@example.com',
    phone: '0123456789',
    address: '123 Đường ABC, Quận 1, TP.HCM',
  },
  {
    id: 2,
    name: 'Trần Thị B',
    email: 'tranthib@example.com',
    phone: '0987654321',
    address: '456 Đường XYZ, Quận 3, TP.HCM',
  },
  {
    id: 3,
    name: 'Nguyễn Văn C',
    email: 'nguyenvanc@example.com',
    phone: '0912345678',
    address: '789 Đường DEF, Quận 5, TP.HCM',
  },
];

// 📌 1. Lấy tất cả user
app.get('/api/users', (req, res) => {
  try {
    res.json({ users });
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
});

// 📌 2. Thêm user mới
app.post('/api/users', (req, res) => {
  try {
    // Chỉ sử dụng key tiếng Anh
    const { name, email, phone, address } = req.body;

    // Validation
    if (!name || !email || !phone || !address) {
      return res.status(400).json({
        message: 'Please provide all required fields: name, email, phone, address'
      });
    }

    if (typeof name !== 'string' || typeof email !== 'string' || 
        typeof phone !== 'string' || typeof address !== 'string') {
      return res.status(400).json({
        message: 'All fields must be strings'
      });
    }

    // Kiểm tra email đã tồn tại chưa
    const existingUser = users.find(user => user.email === email);
    if (existingUser) {
      return res.status(400).json({
        message: 'Email already exists'
      });
    }

    const newUser = { 
      id: nextId++, 
      name, 
      email, 
      phone, 
      address 
    };
    users.push(newUser);
    
    res.status(201).json({ 
      message: 'User added successfully', 
      user: newUser 
    });
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
});

// 📌 3. Lấy user theo ID
app.get('/api/users/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid ID format' });
    }
    
    const user = users.find(u => u.id === id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
});

// 📌 4. Cập nhật user
app.put('/api/users/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid ID format' });
    }

    const userIndex = users.findIndex(u => u.id === id);
    if (userIndex === -1) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Chỉ sử dụng key tiếng Anh
    const { name, email, phone, address } = req.body;
    
    // Validation
    if (!name || !email || !phone || !address) {
      return res.status(400).json({
        message: 'Please provide all required fields: name, email, phone, address'
      });
    }

    users[userIndex] = { id, name, email, phone, address };
    res.json({ message: 'User updated successfully', user: users[userIndex] });
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Reset all data endpoint (phải đặt trước /api/users/:id)
app.delete('/api/users/reset', (req, res) => {
  try {
    // Reset toàn bộ dữ liệu về trạng thái ban đầu
    nextId = 4;
    users = [
      {
        id: 1,
        name: 'Nguyễn Văn A',
        email: 'nguyenvana@example.com',
        phone: '0123456789',
        address: '123 Đường ABC, Quận 1, TP.HCM',
      },
      {
        id: 2,
        name: 'Trần Thị B',
        email: 'tranthib@example.com',
        phone: '0987654321',
        address: '456 Đường XYZ, Quận 3, TP.HCM',
      },
      {
        id: 3,
        name: 'Nguyễn Văn C',
        email: 'nguyenvanc@example.com',
        phone: '0912345678',
        address: '789 Đường DEF, Quận 5, TP.HCM',
      },
    ];
    
    res.json({ 
      message: 'All data has been reset to initial state',
      users: users
    });
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
});

// 📌 5. Xóa user
app.delete('/api/users/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid ID format' });
    }

    const userIndex = users.findIndex(u => u.id === id);
    if (userIndex === -1) {
      return res.status(404).json({ message: 'User not found' });
    }

    const deletedUser = users.splice(userIndex, 1)[0];
    res.json({ message: 'User deleted successfully', user: deletedUser });
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'User API is running' });
});

app.listen(PORT, () => {
  console.log(`✅ User API Server is running at http://localhost:${PORT}`);
  console.log(`📋 Available endpoints:`);
  console.log(`   GET    /api/users     - Get all users`);
  console.log(`   POST   /api/users     - Add new user`);
  console.log(`   GET    /api/users/:id - Get user by ID`);
  console.log(`   PUT    /api/users/:id - Update user`);
  console.log(`   DELETE /api/users/:id - Delete user`);
  console.log(`   DELETE /api/users/reset - Reset all data`);
  console.log(`   GET    /api/health    - Health check`);
});
