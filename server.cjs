const jsonServer = require('json-server');
const auth = require('json-server-auth');
const path = require('path');

const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, 'db.json'));
const middlewares = jsonServer.defaults();

// Bind the router db to the app
server.db = router.db;

// Set default middlewares (logger, static, cors and no-cache)
server.use(middlewares);

// Add custom routes before JSON Server router
server.use(jsonServer.bodyParser);

// Rewrite all /api requests to root
server.use(jsonServer.rewriter({
  '/api/*': '/$1',
}));

// Custom route for checking username availability (Public)
server.get('/check-username', (req, res) => {
  const { userName } = req.query;
  const users = router.db.get('users').value();
  const exists = users && users.some(u => u.userName === userName);
  res.json({ exists });
});

// Custom route for Dashboard stats (Public - only returns count)
server.get('/users-count', (req, res) => {
  const users = router.db.get('users').value();
  res.json({ count: users ? users.length : 0 });
});

// JSON Server Auth rules
const rules = auth.rewriter({
  // Permission rules
  users: 600, // Only logged in user can access/modify their own data
  movies: 644, // Everyone can read, only logged in users can write
  news: 644,
  promotions: 644,
  categories: 644,
  settings: 644
});

server.use(rules);
server.use(auth);
// Mount router at root to match rewrites
server.use(router);

// Start server
const PORT = 3001;
server.listen(PORT, () => {
  console.log(`🚀 JSON Server is running on http://localhost:${PORT}`);
  console.log(`📊 Database: db.json`);
  console.log(`🔐 Auth endpoints:`);
  console.log(`   POST http://localhost:${PORT}/api/register`);
  console.log(`   POST http://localhost:${PORT}/api/login`);
  console.log(`📝 API endpoints:`);
  console.log(`   GET  http://localhost:${PORT}/api/movies`);
  console.log(`   GET  http://localhost:${PORT}/api/news`);
  console.log(`   GET  http://localhost:${PORT}/api/promotions`);
});
