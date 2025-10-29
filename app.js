const express = require('express');
const app = express();

const authRoutes = require('./routes/authRoutes');
const blogRoutes = require('./routes/blogRoutes');

app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/blogs', blogRoutes);

app.listen(4000, () => {
  console.log('Server running at http://localhost:4000');
});
