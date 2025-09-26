
// backend/index.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());


// MongoDB connection
mongoose.connect('mongodb://localhost:27017/mydb', {
useNewUrlParser: true,
useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error(err));


// Simple schema
const UserSchema = new mongoose.Schema({
name: String,
email: String,
});
const User = mongoose.model('User', UserSchema);


// Routes
app.get('/api/users', async (req, res) => {
const users = await User.find();
res.json(users);
});


// Add user record
app.post('/api/users', async (req, res) => {
const user = new User(req.body);
await user.save();
res.json(user);
});


// Update user by ID
app.put('/api/users/:id', async (req, res) => {
try {
const updatedUser = await User.findByIdAndUpdate(
req.params.id,
req.body,
{ new: true } // return the updated document
);
res.json(updatedUser);
} catch (err) {
res.status(500).json({ error: 'Failed to update user' });
}
});


// Delete user by ID
app.delete('/api/users/:id', async (req, res) => {
try {
await User.findByIdAndDelete(req.params.id);
res.json({ message: 'User deleted successfully' });
} catch (err) {
res.status(500).json({ error: 'Failed to delete user' });
}
});


// Start server
app.listen(5000, () => {
console.log('Server running on http://localhost:5000');
});