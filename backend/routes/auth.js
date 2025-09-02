const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const { runQuery, getOne } = require('../config/database');
const { generateToken, generateRefreshToken, JWT_SECRET } = require('../middleware/auth');

const router = express.Router();

// Регистрация нового пользователя
router.post('/register', [
  body('email')
    .isEmail()
    .withMessage('Введите корректный email адрес')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Пароль должен содержать минимум 6 символов')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Пароль должен содержать буквы и цифры'),
  body('firstName')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Имя должно содержать от 2 до 50 символов'),
  body('lastName')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Фамилия должна содержать от 2 до 50 символов'),
  body('phone')
    .optional()
    .matches(/^\+?[\d\s\-\(\)]+$/)
    .withMessage('Введите корректный номер телефона'),
  body('company')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Название компании не должно превышать 100 символов'),
  body('position')
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage('Должность не должна превышать 50 символов')
], async (req, res) => {
  try {
    // Проверяем валидацию
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Ошибка валидации',
        details: errors.array()
      });
    }

    const { email, password, firstName, lastName, phone, company, position } = req.body;

    // Проверяем, существует ли пользователь с таким email
    const existingUser = await getOne('SELECT id FROM users WHERE email = ?', [email]);
    if (existingUser) {
      return res.status(400).json({
        error: 'Пользователь уже существует',
        message: 'Пользователь с таким email уже зарегистрирован'
      });
    }

    // Хешируем пароль
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Создаем пользователя
    const result = await runQuery(
      `INSERT INTO users (email, password, firstName, lastName, phone, company, position, loyaltyPoints, rating)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [email, hashedPassword, firstName, lastName, phone || null, company || null, position || null, 0, 5.0]
    );

    // Создаем настройки пользователя
    await runQuery(
      `INSERT INTO user_settings (userId, emailNotifications, smsNotifications, pushNotifications)
       VALUES (?, ?, ?, ?)`,
      [result.id, 1, 0, 1]
    );

    // Генерируем токены
    const token = generateToken(result.id);
    const refreshToken = generateRefreshToken(result.id);

    // Получаем созданного пользователя
    const newUser = await getOne(
      'SELECT id, email, firstName, lastName, phone, company, position, avatar, loyaltyPoints, rating, isAdmin FROM users WHERE id = ?',
      [result.id]
    );

    res.status(201).json({
      message: 'Пользователь успешно зарегистрирован',
      user: {
        ...newUser,
        password: undefined // Не отправляем пароль
      },
      token,
      refreshToken
    });

  } catch (error) {
    console.error('Ошибка регистрации:', error);
    res.status(500).json({
      error: 'Ошибка регистрации',
      message: 'Не удалось зарегистрировать пользователя'
    });
  }
});

// Вход в систему
router.post('/login', [
  body('email')
    .isEmail()
    .withMessage('Введите корректный email адрес')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Введите пароль')
], async (req, res) => {
  try {
    // Проверяем валидацию
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Ошибка валидации',
        details: errors.array()
      });
    }

    const { email, password } = req.body;

    // Получаем пользователя
    const user = await getOne(
      'SELECT id, email, password, firstName, lastName, phone, company, position, avatar, loyaltyPoints, rating, isAdmin, isActive FROM users WHERE email = ?',
      [email]
    );

    if (!user) {
      return res.status(401).json({
        error: 'Ошибка аутентификации',
        message: 'Неверный email или пароль'
      });
    }

    // Проверяем, активен ли пользователь
    if (!user.isActive) {
      return res.status(403).json({
        error: 'Аккаунт заблокирован',
        message: 'Ваш аккаунт временно заблокирован. Обратитесь к администратору.'
      });
    }

    // Проверяем пароль
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({
        error: 'Ошибка аутентификации',
        message: 'Неверный email или пароль'
      });
    }

    // Генерируем токены
    const token = generateToken(user.id);
    const refreshToken = generateRefreshToken(user.id);

    // Обновляем время последнего входа
    await runQuery(
      'UPDATE users SET updatedAt = CURRENT_TIMESTAMP WHERE id = ?',
      [user.id]
    );

    res.json({
      message: 'Вход выполнен успешно',
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone,
        company: user.company,
        position: user.position,
        avatar: user.avatar,
        loyaltyPoints: user.loyaltyPoints,
        rating: user.rating,
        isAdmin: user.isAdmin
      },
      token,
      refreshToken
    });

  } catch (error) {
    console.error('Ошибка входа:', error);
    res.status(500).json({
      error: 'Ошибка входа',
      message: 'Не удалось войти в систему'
    });
  }
});

// Обновление токена
router.post('/refresh', async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({
        error: 'Refresh токен не предоставлен',
        message: 'Необходим refresh токен для обновления доступа'
      });
    }

    // Проверяем refresh токен
    const decoded = jwt.verify(refreshToken, JWT_SECRET);
    
    if (decoded.type !== 'refresh') {
      return res.status(400).json({
        error: 'Неверный тип токена',
        message: 'Предоставлен неверный тип токена'
      });
    }

    // Проверяем, существует ли пользователь
    const user = await getOne(
      'SELECT id, isActive FROM users WHERE id = ?',
      [decoded.userId]
    );

    if (!user || !user.isActive) {
      return res.status(401).json({
        error: 'Пользователь не найден',
        message: 'Пользователь не существует или заблокирован'
      });
    }

    // Генерируем новые токены
    const newToken = generateToken(user.id);
    const newRefreshToken = generateRefreshToken(user.id);

    res.json({
      message: 'Токен обновлен',
      token: newToken,
      refreshToken: newRefreshToken
    });

  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        error: 'Refresh токен истек',
        message: 'Необходимо повторно войти в систему'
      });
    } else if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        error: 'Недействительный refresh токен',
        message: 'Токен поврежден или неверен'
      });
    } else {
      console.error('Ошибка обновления токена:', error);
      res.status(500).json({
        error: 'Ошибка обновления токена',
        message: 'Не удалось обновить токен'
      });
    }
  }
});

// Выход из системы (опционально - можно добавить blacklist токенов)
router.post('/logout', (req, res) => {
  res.json({
    message: 'Выход выполнен успешно'
  });
});

// Проверка статуса аутентификации
router.get('/me', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({
        error: 'Токен не предоставлен',
        message: 'Необходима авторизация'
      });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await getOne(
      'SELECT id, email, firstName, lastName, phone, company, position, avatar, loyaltyPoints, rating, isAdmin, isActive FROM users WHERE id = ?',
      [decoded.userId]
    );

    if (!user || !user.isActive) {
      return res.status(401).json({
        error: 'Пользователь не найден',
        message: 'Пользователь не существует или заблокирован'
      });
    }

    res.json({
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone,
        company: user.company,
        position: user.position,
        avatar: user.avatar,
        loyaltyPoints: user.loyaltyPoints,
        rating: user.rating,
        isAdmin: user.isAdmin
      }
    });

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
      console.error('Ошибка проверки токена:', error);
      res.status(500).json({
        error: 'Ошибка проверки токена',
        message: 'Не удалось проверить токен'
      });
    }
  }
});

module.exports = router;
