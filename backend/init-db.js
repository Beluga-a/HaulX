const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const path = require('path');

// Путь к базе данных
const dbPath = path.join(__dirname, 'database', 'haulx.db');

// Создаем директорию для базы данных, если её нет
const fs = require('fs');
const dbDir = path.dirname(dbPath);
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

// Создаем подключение к базе данных
const db = new sqlite3.Database(dbPath);

console.log('🗄️  Инициализация базы данных HaulX...');

// Включаем foreign keys
db.run('PRAGMA foreign_keys = ON');

// Создаем таблицы
db.serialize(() => {
  console.log('📋 Создание таблиц...');

  // Таблица пользователей
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      firstName TEXT NOT NULL,
      lastName TEXT NOT NULL,
      phone TEXT,
      company TEXT,
      position TEXT,
      avatar TEXT,
      loyaltyPoints INTEGER DEFAULT 0,
      rating REAL DEFAULT 5.0,
      isActive BOOLEAN DEFAULT 1,
      isAdmin BOOLEAN DEFAULT 0,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `, (err) => {
    if (err) console.error('❌ Ошибка создания таблицы users:', err);
    else console.log('✅ Таблица users создана');
  });

  // Таблица заказов
  db.run(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER NOT NULL,
      orderNumber TEXT UNIQUE NOT NULL,
      status TEXT DEFAULT 'pending',
      route TEXT NOT NULL,
      cargo TEXT NOT NULL,
      weight TEXT NOT NULL,
      price REAL NOT NULL,
      truck TEXT NOT NULL,
      departureDate TEXT,
      estimatedDelivery TEXT,
      actualDelivery TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (userId) REFERENCES users (id) ON DELETE CASCADE
    )
  `, (err) => {
    if (err) console.error('❌ Ошибка создания таблицы orders:', err);
    else console.log('✅ Таблица orders создана');
  });

  // Таблица документов
  db.run(`
    CREATE TABLE IF NOT EXISTS documents (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER NOT NULL,
      orderId INTEGER,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      filePath TEXT NOT NULL,
      status TEXT DEFAULT 'pending',
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (userId) REFERENCES users (id) ON DELETE CASCADE,
      FOREIGN KEY (orderId) REFERENCES orders (id) ON DELETE SET NULL
    )
  `, (err) => {
    if (err) console.error('❌ Ошибка создания таблицы documents:', err);
    else console.log('✅ Таблица documents создана');
  });

  // Таблица уведомлений
  db.run(`
    CREATE TABLE IF NOT EXISTS notifications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER NOT NULL,
      title TEXT NOT NULL,
      message TEXT NOT NULL,
      type TEXT DEFAULT 'info',
      isRead BOOLEAN DEFAULT 0,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (userId) REFERENCES users (id) ON DELETE CASCADE
    )
  `, (err) => {
    if (err) console.error('❌ Ошибка создания таблицы notifications:', err);
    else console.log('✅ Таблица notifications создана');
  });

  // Таблица настроек пользователей
  db.run(`
    CREATE TABLE IF NOT EXISTS user_settings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER UNIQUE NOT NULL,
      emailNotifications BOOLEAN DEFAULT 1,
      smsNotifications BOOLEAN DEFAULT 0,
      pushNotifications BOOLEAN DEFAULT 1,
      language TEXT DEFAULT 'ru',
      timezone TEXT DEFAULT 'Europe/Moscow',
      currency TEXT DEFAULT 'RUB',
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (userId) REFERENCES users (id) ON DELETE CASCADE
    )
  `, (err) => {
    if (err) console.error('❌ Ошибка создания таблицы user_settings:', err);
    else console.log('✅ Таблица user_settings создана');
  });

  // Создаем индексы для оптимизации
  db.run('CREATE INDEX IF NOT EXISTS idx_users_email ON users(email)', (err) => {
    if (err) console.error('❌ Ошибка создания индекса users_email:', err);
    else console.log('✅ Индекс users_email создан');
  });

  db.run('CREATE INDEX IF NOT EXISTS idx_orders_userId ON orders(userId)', (err) => {
    if (err) console.error('❌ Ошибка создания индекса orders_userId:', err);
    else console.log('✅ Индекс orders_userId создан');
  });

  db.run('CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status)', (err) => {
    if (err) console.error('❌ Ошибка создания индекса orders_status:', err);
    else console.log('✅ Индекс orders_status создан');
  });

  // Создаем тестового админа
  const createAdminUser = () => {
    const adminEmail = 'admin@haulx.com';
    const adminPassword = 'admin123';
    
    db.get('SELECT id FROM users WHERE email = ?', [adminEmail], (err, row) => {
      if (err) {
        console.error('❌ Ошибка проверки админа:', err);
        return;
      }
      
      if (!row) {
        bcrypt.hash(adminPassword, 10, (err, hash) => {
          if (err) {
            console.error('❌ Ошибка хеширования пароля:', err);
            return;
          }
          
          db.run(`
            INSERT INTO users (email, password, firstName, lastName, phone, company, position, isAdmin, loyaltyPoints)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
          `, [adminEmail, hash, 'Админ', 'HaulX', '+7 (800) 555-35-35', 'HaulX', 'Администратор', 1, 9999], (err) => {
            if (err) {
              console.error('❌ Ошибка создания админа:', err);
            } else {
              console.log('✅ Тестовый админ создан:');
              console.log('   📧 Email: admin@haulx.com');
              console.log('   🔑 Пароль: admin123');
            }
          });
        });
      } else {
        console.log('ℹ️  Админ уже существует');
      }
    });
  };

  // Создаем тестового пользователя
  const createTestUser = () => {
    const testEmail = 'test@haulx.com';
    const testPassword = 'test123';
    
    db.get('SELECT id FROM users WHERE email = ?', [testEmail], (err, row) => {
      if (err) {
        console.error('❌ Ошибка проверки тестового пользователя:', err);
        return;
      }
      
      if (!row) {
        bcrypt.hash(testPassword, 10, (err, hash) => {
          if (err) {
            console.error('❌ Ошибка хеширования пароля:', err);
            return;
          }
          
          db.run(`
            INSERT INTO users (email, password, firstName, lastName, phone, company, position, loyaltyPoints)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
          `, [testEmail, hash, 'Александр', 'Петров', '+7 (999) 123-45-67', 'ООО "ТрансЛогист"', 'Логист', 1250], (err) => {
            if (err) {
              console.error('❌ Ошибка создания тестового пользователя:', err);
            } else {
              console.log('✅ Тестовый пользователь создан:');
              console.log('   📧 Email: test@haulx.com');
              console.log('   🔑 Пароль: test123');
            }
          });
        });
      } else {
        console.log('ℹ️  Тестовый пользователь уже существует');
      }
    });
  };

  // Создаем тестовые данные после создания таблиц
  setTimeout(() => {
    createAdminUser();
    createTestUser();
    
    // Создаем настройки для тестового пользователя
    setTimeout(() => {
      db.run(`
        INSERT OR IGNORE INTO user_settings (userId, emailNotifications, smsNotifications, pushNotifications)
        SELECT id, 1, 0, 1 FROM users WHERE email = 'test@haulx.com'
      `, (err) => {
        if (err) console.error('❌ Ошибка создания настроек:', err);
        else console.log('✅ Настройки пользователя созданы');
      });
    }, 1000);
  }, 2000);
});

// Закрываем соединение после завершения
setTimeout(() => {
  db.close((err) => {
    if (err) {
      console.error('❌ Ошибка закрытия базы данных:', err);
    } else {
      console.log('🗄️  База данных инициализирована успешно!');
      console.log('📁 Путь к БД:', dbPath);
      console.log('\n🚀 Теперь можно запускать сервер: npm run dev');
    }
  });
}, 5000);

