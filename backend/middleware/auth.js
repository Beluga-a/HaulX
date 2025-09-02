const jwt = require('jsonwebtoken');
const { getOne } = require('../config/database');

// Секретный ключ для JWT (в продакшене должен быть в переменных окружения)
const JWT_SECRET = process.env.JWT_SECRET || 'haulx-super-secret-key-2024';

// Middleware для проверки JWT токена
const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({ 
        error: 'Токен доступа не предоставлен',
        message: 'Необходима авторизация для доступа к этому ресурсу'
      });
    }

    // Проверяем токен
    const decoded = jwt.verify(token, JWT_SECRET);
    
    // Получаем информацию о пользователе из базы данных
    const user = await getOne(
      'SELECT id, email, firstName, lastName, phone, company, position, avatar, loyaltyPoints, rating, isAdmin, isActive FROM users WHERE id = ? AND isActive = 1',
      [decoded.userId]
    );

    if (!user) {
      return res.status(401).json({ 
        error: 'Недействительный токен',
        message: 'Пользователь не найден или заблокирован'
      });
    }

    // Добавляем информацию о пользователе в request
    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ 
        error: 'Токен истек',
        message: 'Необходимо повторно войти в систему'
      });
    } else if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ 
        error: 'Недействительный токен',
        message: 'Токен поврежден или неверен'
      });
    } else {
      console.error('Ошибка аутентификации:', error);
      return res.status(500).json({ 
        error: 'Ошибка аутентификации',
        message: 'Внутренняя ошибка сервера'
      });
    }
  }
};

// Middleware для проверки прав администратора
const requireAdmin = (req, res, next) => {
  if (!req.user.isAdmin) {
    return res.status(403).json({ 
      error: 'Доступ запрещен',
      message: 'Требуются права администратора'
    });
  }
  next();
};

// Middleware для проверки активного пользователя
const requireActiveUser = (req, res, next) => {
  if (!req.user.isActive) {
    return res.status(403).json({ 
      error: 'Аккаунт заблокирован',
      message: 'Ваш аккаунт временно заблокирован. Обратитесь к администратору.'
    });
  }
  next();
};

// Функция для генерации JWT токена
const generateToken = (userId) => {
  return jwt.sign(
    { userId },
    JWT_SECRET,
    { expiresIn: '7d' } // Токен действителен 7 дней
  );
};

// Функция для генерации refresh токена
const generateRefreshToken = (userId) => {
  return jwt.sign(
    { userId, type: 'refresh' },
    JWT_SECRET,
    { expiresIn: '30d' } // Refresh токен действителен 30 дней
  );
};

module.exports = {
  authenticateToken,
  requireAdmin,
  requireActiveUser,
  generateToken,
  generateRefreshToken,
  JWT_SECRET
};

