const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Путь к базе данных
const dbPath = path.join(__dirname, '..', 'database', 'haulx.db');

// Создаем подключение к базе данных
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('❌ Ошибка подключения к базе данных:', err.message);
  } else {
    console.log('🗄️  Подключение к базе данных SQLite установлено');
    
    // Включаем foreign keys
    db.run('PRAGMA foreign_keys = ON');
    
    // Включаем WAL режим для лучшей производительности
    db.run('PRAGMA journal_mode = WAL');
    
    // Оптимизируем настройки
    db.run('PRAGMA synchronous = NORMAL');
    db.run('PRAGMA cache_size = 10000');
    db.run('PRAGMA temp_store = MEMORY');
  }
});

// Функция для выполнения запросов с промисами
const runQuery = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err) {
      if (err) {
        reject(err);
      } else {
        resolve({
          id: this.lastID,
          changes: this.changes
        });
      }
    });
  });
};

// Функция для получения одной записи
const getOne = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) {
        reject(err);
      } else {
        resolve(row);
      }
    });
  });
};

// Функция для получения множества записей
const getAll = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) {
        reject(err);
      } else {
        resolve(rows);
      }
    });
  });
};

// Функция для выполнения транзакций
const runTransaction = (queries) => {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      db.run('BEGIN TRANSACTION');
      
      let completed = 0;
      let hasError = false;
      
      queries.forEach((query, index) => {
        db.run(query.sql, query.params || [], function(err) {
          if (err && !hasError) {
            hasError = true;
            db.run('ROLLBACK');
            reject(err);
          } else {
            completed++;
            if (completed === queries.length && !hasError) {
              db.run('COMMIT');
              resolve();
            }
          }
        });
      });
    });
  });
};

// Функция для закрытия соединения
const closeConnection = () => {
  return new Promise((resolve, reject) => {
    db.close((err) => {
      if (err) {
        reject(err);
      } else {
        resolve();
      }
    });
  });
};

module.exports = {
  db,
  runQuery,
  getOne,
  getAll,
  runTransaction,
  closeConnection
};

