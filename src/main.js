import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import exphbs from 'express-handlebars';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Handlebars setup
app.engine('hbs', exphbs.engine({
  extname: '.hbs',
  layoutsDir: path.join(__dirname, 'views/layouts'),
  defaultLayout: 'main'
}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  res.render('home', { title: 'Welcome' });
});

app.get('/events', (req, res) => {
  res.render('events', { title: 'Events', message: 'List of events coming soon!' });
});

app.get('/admin', (req, res) => {
  res.render('admin', { title: 'Admin Dashboard', message: 'Welcome Admin!' });
});

app.get('/member', (req, res) => {
  res.render('member', { title: 'Member Dashboard', message: 'Welcome Member!' });
});

// Start server
const PORT = 4000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
