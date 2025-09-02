const express = require('express');
const { body, validationResult } = require('express-validator');
const { runQuery, getOne, getAll } = require('../config/database');
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const router = express.Router();

// Настройка multer для загрузки файлов
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '..', 'uploads', 'avatars');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, `avatar-${req.user.id}-${uniqueSuffix}${path.extname(file.originalname)}`);
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Разрешены только изображения (jpeg, jpg, png, gif, webp)'));
    }
  }
});

// Получить профиль текущего пользователя
router.get('/profile', authenticateToken, async (req, res) => {
  try {
    const user = await getOne(
      `SELECT u.id, u.email, u.firstName, u.lastName, u.phone, u.company, u.position, 
              u.avatar, u.loyaltyPoints, u.rating, u.isAdmin, u.createdAt,
              us.emailNotifications, us.smsNotifications, us.pushNotifications, us.language, us.timezone, us.currency
       FROM users u
       LEFT JOIN user_settings us ON u.id = us.userId
       WHERE u.id = ?`,
      [req.user.id]
    );

    if (!user) {
      return res.status(404).json({
        error: 'Пользователь не найден',
        message: 'Профиль не найден'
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
        isAdmin: user.isAdmin,
        createdAt: user.createdAt,
        settings: {
          emailNotifications: user.emailNotifications,
          smsNotifications: user.smsNotifications,
          pushNotifications: user.pushNotifications,
          language: user.language,
          timezone: user.timezone,
          currency: user.currency
        }
      }
    });

  } catch (error) {
    console.error('Ошибка получения профиля:', error);
    res.status(500).json({
      error: 'Ошибка получения профиля',
      message: 'Не удалось получить профиль пользователя'
    });
  }
});

// Обновить профиль пользователя
router.put('/profile', authenticateToken, [
  body('firstName')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Имя должно содержать от 2 до 50 символов'),
  body('lastName')
    .optional()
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

    const { firstName, lastName, phone, company, position } = req.body;
    const updateFields = [];
    const updateValues = [];

    if (firstName !== undefined) {
      updateFields.push('firstName = ?');
      updateValues.push(firstName);
    }
    if (lastName !== undefined) {
      updateFields.push('lastName = ?');
      updateValues.push(lastName);
    }
    if (phone !== undefined) {
      updateFields.push('phone = ?');
      updateValues.push(phone);
    }
    if (company !== undefined) {
      updateFields.push('company = ?');
      updateValues.push(company);
    }
    if (position !== undefined) {
      updateFields.push('position = ?');
      updateValues.push(position);
    }

    if (updateFields.length === 0) {
      return res.status(400).json({
        error: 'Нет данных для обновления',
        message: 'Предоставьте хотя бы одно поле для обновления'
      });
    }

    updateFields.push('updatedAt = CURRENT_TIMESTAMP');
    updateValues.push(req.user.id);

    await runQuery(
      `UPDATE users SET ${updateFields.join(', ')} WHERE id = ?`,
      updateValues
    );

    // Получаем обновленный профиль
    const updatedUser = await getOne(
      'SELECT id, email, firstName, lastName, phone, company, position, avatar, loyaltyPoints, rating, isAdmin FROM users WHERE id = ?',
      [req.user.id]
    );

    res.json({
      message: 'Профиль успешно обновлен',
      user: updatedUser
    });

  } catch (error) {
    console.error('Ошибка обновления профиля:', error);
    res.status(500).json({
      error: 'Ошибка обновления профиля',
      message: 'Не удалось обновить профиль'
    });
  }
});

// Загрузить аватар
router.post('/avatar', authenticateToken, upload.single('avatar'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        error: 'Файл не загружен',
        message: 'Выберите файл для загрузки'
      });
    }

    const avatarPath = `/uploads/avatars/${path.basename(req.file.path)}`;

    // Обновляем путь к аватару в базе данных
    await runQuery(
      'UPDATE users SET avatar = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?',
      [avatarPath, req.user.id]
    );

    res.json({
      message: 'Аватар успешно загружен',
      avatar: avatarPath
    });

  } catch (error) {
    console.error('Ошибка загрузки аватара:', error);
    res.status(500).json({
      error: 'Ошибка загрузки аватара',
      message: 'Не удалось загрузить аватар'
    });
  }
});

// Обновить настройки пользователя
router.put('/settings', authenticateToken, [
  body('emailNotifications')
    .optional()
    .isBoolean()
    .withMessage('emailNotifications должно быть булевым значением'),
  body('smsNotifications')
    .optional()
    .isBoolean()
    .withMessage('smsNotifications должно быть булевым значением'),
  body('pushNotifications')
    .optional()
    .isBoolean()
    .withMessage('pushNotifications должно быть булевым значением'),
  body('language')
    .optional()
    .isIn(['ru', 'en'])
    .withMessage('Поддерживаемые языки: ru, en'),
  body('timezone')
    .optional()
    .isString()
    .withMessage('Timezone должен быть строкой'),
  body('currency')
    .optional()
    .isIn(['RUB', 'USD', 'EUR'])
    .withMessage('Поддерживаемые валюты: RUB, USD, EUR')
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

    const { emailNotifications, smsNotifications, pushNotifications, language, timezone, currency } = req.body;
    const updateFields = [];
    const updateValues = [];

    if (emailNotifications !== undefined) {
      updateFields.push('emailNotifications = ?');
      updateValues.push(emailNotifications);
    }
    if (smsNotifications !== undefined) {
      updateFields.push('smsNotifications = ?');
      updateValues.push(smsNotifications);
    }
    if (pushNotifications !== undefined) {
      updateFields.push('pushNotifications = ?');
      updateValues.push(pushNotifications);
    }
    if (language !== undefined) {
      updateFields.push('language = ?');
      updateValues.push(language);
    }
    if (timezone !== undefined) {
      updateFields.push('timezone = ?');
      updateValues.push(timezone);
    }
    if (currency !== undefined) {
      updateFields.push('currency = ?');
      updateValues.push(currency);
    }

    if (updateFields.length === 0) {
      return res.status(400).json({
        error: 'Нет данных для обновления',
        message: 'Предоставьте хотя бы одну настройку для обновления'
      });
    }

    updateFields.push('updatedAt = CURRENT_TIMESTAMP');
    updateValues.push(req.user.id);

    await runQuery(
      `UPDATE user_settings SET ${updateFields.join(', ')} WHERE userId = ?`,
      updateValues
    );

    res.json({
      message: 'Настройки успешно обновлены'
    });

  } catch (error) {
    console.error('Ошибка обновления настроек:', error);
    res.status(500).json({
      error: 'Ошибка обновления настроек',
      message: 'Не удалось обновить настройки'
    });
  }
});

// Получить всех пользователей (только для админов)
router.get('/', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { page = 1, limit = 20, search = '', status = 'all' } = req.query;
    const offset = (page - 1) * limit;

    let whereClause = '';
    let queryParams = [];

    if (search) {
      whereClause += 'WHERE (u.firstName LIKE ? OR u.lastName LIKE ? OR u.email LIKE ? OR u.company LIKE ?)';
      const searchTerm = `%${search}%`;
      queryParams = [searchTerm, searchTerm, searchTerm, searchTerm];
    }

    if (status !== 'all') {
      if (whereClause) {
        whereClause += ' AND u.isActive = ?';
      } else {
        whereClause = 'WHERE u.isActive = ?';
      }
      queryParams.push(status === 'active' ? 1 : 0);
    }

    // Получаем общее количество пользователей
    const countResult = await getOne(
      `SELECT COUNT(*) as total FROM users u ${whereClause}`,
      queryParams
    );

    // Получаем пользователей с пагинацией
    const users = await getAll(
      `SELECT u.id, u.email, u.firstName, u.lastName, u.phone, u.company, u.position, 
              u.avatar, u.loyaltyPoints, u.rating, u.isAdmin, u.isActive, u.createdAt
       FROM users u ${whereClause}
       ORDER BY u.createdAt DESC
       LIMIT ? OFFSET ?`,
      [...queryParams, parseInt(limit), offset]
    );

    res.json({
      users,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(countResult.total / limit),
        totalUsers: countResult.total,
        usersPerPage: parseInt(limit)
      }
    });

  } catch (error) {
    console.error('Ошибка получения пользователей:', error);
    res.status(500).json({
      error: 'Ошибка получения пользователей',
      message: 'Не удалось получить список пользователей'
    });
  }
});

// Получить пользователя по ID (только для админов)
router.get('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    const user = await getOne(
      `SELECT u.id, u.email, u.firstName, u.lastName, u.phone, u.company, u.position, 
              u.avatar, u.loyaltyPoints, u.rating, u.isAdmin, u.isActive, u.createdAt,
              us.emailNotifications, us.smsNotifications, us.pushNotifications, us.language, us.timezone, us.currency
       FROM users u
       LEFT JOIN user_settings us ON u.id = us.userId
       WHERE u.id = ?`,
      [id]
    );

    if (!user) {
      return res.status(404).json({
        error: 'Пользователь не найден',
        message: 'Пользователь с указанным ID не существует'
      });
    }

    res.json({ user });

  } catch (error) {
    console.error('Ошибка получения пользователя:', error);
    res.status(500).json({
      error: 'Ошибка получения пользователя',
      message: 'Не удалось получить информацию о пользователе'
    });
  }
});

// Обновить пользователя (только для админов)
router.put('/:id', authenticateToken, requireAdmin, [
  body('firstName')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Имя должно содержать от 2 до 50 символов'),
  body('lastName')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Фамилия должна содержать от 2 до 50 символов'),
  body('isActive')
    .optional()
    .isBoolean()
    .withMessage('isActive должно быть булевым значением'),
  body('isAdmin')
    .optional()
    .isBoolean()
    .withMessage('isAdmin должно быть булевым значением'),
  body('loyaltyPoints')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Бонусные баллы должны быть положительным числом'),
  body('rating')
    .optional()
    .isFloat({ min: 0, max: 5 })
    .withMessage('Рейтинг должен быть от 0 до 5')
], async (req, res) => {
  try {
    const { id } = req.params;

    // Проверяем валидацию
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Ошибка валидации',
        details: errors.array()
      });
    }

    // Проверяем, существует ли пользователь
    const existingUser = await getOne('SELECT id FROM users WHERE id = ?', [id]);
    if (!existingUser) {
      return res.status(404).json({
        error: 'Пользователь не найден',
        message: 'Пользователь с указанным ID не существует'
      });
    }

    const { firstName, lastName, isActive, isAdmin, loyaltyPoints, rating } = req.body;
    const updateFields = [];
    const updateValues = [];

    if (firstName !== undefined) {
      updateFields.push('firstName = ?');
      updateValues.push(firstName);
    }
    if (lastName !== undefined) {
      updateFields.push('lastName = ?');
      updateValues.push(lastName);
    }
    if (isActive !== undefined) {
      updateFields.push('isActive = ?');
      updateValues.push(isActive);
    }
    if (isAdmin !== undefined) {
      updateFields.push('isAdmin = ?');
      updateValues.push(isAdmin);
    }
    if (loyaltyPoints !== undefined) {
      updateFields.push('loyaltyPoints = ?');
      updateValues.push(loyaltyPoints);
    }
    if (rating !== undefined) {
      updateFields.push('rating = ?');
      updateValues.push(rating);
    }

    if (updateFields.length === 0) {
      return res.status(400).json({
        error: 'Нет данных для обновления',
        message: 'Предоставьте хотя бы одно поле для обновления'
      });
    }

    updateFields.push('updatedAt = CURRENT_TIMESTAMP');
    updateValues.push(id);

    await runQuery(
      `UPDATE users SET ${updateFields.join(', ')} WHERE id = ?`,
      updateValues
    );

    res.json({
      message: 'Пользователь успешно обновлен'
    });

  } catch (error) {
    console.error('Ошибка обновления пользователя:', error);
    res.status(500).json({
      error: 'Ошибка обновления пользователя',
      message: 'Не удалось обновить пользователя'
    });
  }
});

module.exports = router;

