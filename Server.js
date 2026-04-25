import express from 'express';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';
import { shortUrl, getOriginalUrl } from './Controller/url.js';

const app = express();
const port = 4000;

// Fix __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ✅ MongoDB connection (FIXED)
mongoose.connect(
  'mongodb+srv://shanuk247551_db_user:idHD7HAJOyG5Rkri@cluster0.p6a7qec.mongodb.net/URL_Shortner?retryWrites=true&w=majority'
)
.then(() => console.log('✅ MongoDB Connected..!'))
.catch((err) => console.error('❌ MongoDB Error:', err));

// Routes
app.get('/', (req, res) => {
  res.render('index', { shortUrl: null });
});

app.post('/short', shortUrl);
app.get('/:shortCode', getOriginalUrl);

// Server start
app.listen(port, () => {
  console.log(`🚀 Server running at: http://localhost:${port}`);
});