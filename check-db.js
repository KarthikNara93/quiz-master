const Database = require('better-sqlite3');
const db = new Database('quiz.sqlite');

console.log('=== Database Tables ===');
const tables = db.prepare('SELECT name FROM sqlite_master WHERE type="table"').all();
console.log(tables);

console.log('\n=== Questions Table Schema ===');
try {
  const schema = db.prepare('PRAGMA table_info(questions)').all();
  console.log(schema);
} catch (e) {
  console.log('No questions table found');
}

console.log('\n=== Sample Categories ===');
try {
  const categories = db.prepare('SELECT DISTINCT category FROM questions LIMIT 20').all();
  console.log(categories);
} catch (e) {
  console.log('Error getting categories:', e.message);
}

console.log('\n=== Sample Questions ===');
try {
  const questions = db.prepare('SELECT id, category, difficulty, question FROM questions LIMIT 5').all();
  console.log(questions);
} catch (e) {
  console.log('Error getting questions:', e.message);
}

db.close();
