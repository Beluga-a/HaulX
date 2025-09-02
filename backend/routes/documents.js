const express = require('express');
const { body, validationResult } = require('express-validator');
const { runQuery, getOne, getAll } = require('../config/database');
const { authenticateToken } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const router = express.Router();

// Настройка multer для загрузки документов
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '..', 'uploads', 'documents');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, `doc-${req.user.id}-${uniqueSuffix}${path.extname(file.originalname)}`);
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /pdf|doc|docx|xls|xlsx|txt|jpg|jpeg|png|gif/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Разрешены только документы и изображения (pdf, doc, docx, xls, xlsx, txt, jpg, jpeg, png, gif)'));
    }
  }
});

// Получить все документы пользователя
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { page = 1, limit = 20, type = 'all', orderId } = req.query;
    const offset = (page - 1) * limit;

    let whereClause = 'WHERE d.userId = ?';
    let queryParams = [req.user.id];

    if (type !== 'all') {
      whereClause += ' AND d.type = ?';
      queryParams.push(type);
    }

    if (orderId) {
      whereClause += ' AND d.orderId = ?';
      queryParams.push(orderId);
    }

    // Получаем общее количество документов
    const countResult = await getOne(
      `SELECT COUNT(*) as total FROM documents d ${whereClause}`,
      queryParams
    );

    // Получаем документы с пагинацией
    const documents = await getAll(
      `SELECT d.id, d.name, d.type, d.filePath, d.status, d.createdAt, d.updatedAt,
              o.orderNumber, o.route
       FROM documents d
       LEFT JOIN orders o ON d.orderId = o.id
       ${whereClause}
       ORDER BY d.createdAt DESC
       LIMIT ? OFFSET ?`,
      [...queryParams, parseInt(limit), offset]
    );

    res.json({
      documents,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(countResult.total / limit),
        totalDocuments: countResult.total,
        documentsPerPage: parseInt(limit)
      }
    });

  } catch (error) {
    console.error('Ошибка получения документов:', error);
    res.status(500).json({
      error: 'Ошибка получения документов',
      message: 'Не удалось получить список документов'
    });
  }
});

// Получить документ по ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    const document = await getOne(
      `SELECT d.*, o.orderNumber, o.route
       FROM documents d
       LEFT JOIN orders o ON d.orderId = o.id
       WHERE d.id = ? AND d.userId = ?`,
      [id, req.user.id]
    );

    if (!document) {
      return res.status(404).json({
        error: 'Документ не найден',
        message: 'Документ с указанным ID не существует'
      });
    }

    res.json({ document });

  } catch (error) {
    console.error('Ошибка получения документа:', error);
    res.status(500).json({
      error: 'Ошибка получения документа',
      message: 'Не удалось получить информацию о документе'
    });
  }
});

// Загрузить новый документ
router.post('/', authenticateToken, upload.single('document'), [
  body('name')
    .notEmpty()
    .withMessage('Название документа обязательно'),
  body('type')
    .notEmpty()
    .withMessage('Тип документа обязателен'),
  body('orderId')
    .optional()
    .isInt()
    .withMessage('ID заказа должен быть числом')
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

    if (!req.file) {
      return res.status(400).json({
        error: 'Файл не загружен',
        message: 'Выберите файл для загрузки'
      });
    }

    const { name, type, orderId } = req.body;
    const filePath = `/uploads/documents/${path.basename(req.file.path)}`;

    // Если указан orderId, проверяем, что заказ принадлежит пользователю
    if (orderId) {
      const order = await getOne(
        'SELECT id FROM orders WHERE id = ? AND userId = ?',
        [orderId, req.user.id]
      );

      if (!order) {
        return res.status(400).json({
          error: 'Заказ не найден',
          message: 'Указанный заказ не существует или не принадлежит вам'
        });
      }
    }

    // Создаем документ
    const result = await runQuery(
      `INSERT INTO documents (userId, orderId, name, type, filePath, status)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [req.user.id, orderId || null, name, type, filePath, 'pending']
    );

    // Получаем созданный документ
    const newDocument = await getOne(
      'SELECT * FROM documents WHERE id = ?',
      [result.id]
    );

    res.status(201).json({
      message: 'Документ успешно загружен',
      document: newDocument
    });

  } catch (error) {
    console.error('Ошибка загрузки документа:', error);
    res.status(500).json({
      error: 'Ошибка загрузки документа',
      message: 'Не удалось загрузить документ'
    });
  }
});

// Обновить документ
router.put('/:id', authenticateToken, [
  body('name')
    .optional()
    .notEmpty()
    .withMessage('Название документа не может быть пустым'),
  body('type')
    .optional()
    .notEmpty()
    .withMessage('Тип документа не может быть пустым'),
  body('status')
    .optional()
    .isIn(['pending', 'approved', 'rejected'])
    .withMessage('Неверный статус документа'),
  body('orderId')
    .optional()
    .isInt()
    .withMessage('ID заказа должен быть числом')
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

    // Проверяем, существует ли документ и принадлежит ли он пользователю
    const existingDocument = await getOne(
      'SELECT id FROM documents WHERE id = ? AND userId = ?',
      [id, req.user.id]
    );

    if (!existingDocument) {
      return res.status(404).json({
        error: 'Документ не найден',
        message: 'Документ с указанным ID не существует'
      });
    }

    const { name, type, status, orderId } = req.body;
    const updateFields = [];
    const updateValues = [];

    if (name !== undefined) {
      updateFields.push('name = ?');
      updateValues.push(name);
    }
    if (type !== undefined) {
      updateFields.push('type = ?');
      updateValues.push(type);
    }
    if (status !== undefined) {
      updateFields.push('status = ?');
      updateValues.push(status);
    }
    if (orderId !== undefined) {
      // Проверяем, что заказ принадлежит пользователю
      if (orderId) {
        const order = await getOne(
          'SELECT id FROM orders WHERE id = ? AND userId = ?',
          [orderId, req.user.id]
        );

        if (!order) {
          return res.status(400).json({
            error: 'Заказ не найден',
            message: 'Указанный заказ не существует или не принадлежит вам'
          });
        }
      }
      
      updateFields.push('orderId = ?');
      updateValues.push(orderId);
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
      `UPDATE documents SET ${updateFields.join(', ')} WHERE id = ?`,
      updateValues
    );

    res.json({
      message: 'Документ успешно обновлен'
    });

  } catch (error) {
    console.error('Ошибка обновления документа:', error);
    res.status(500).json({
      error: 'Ошибка обновления документа',
      message: 'Не удалось обновить документ'
    });
  }
});

// Удалить документ
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    // Проверяем, существует ли документ и принадлежит ли он пользователю
    const existingDocument = await getOne(
      'SELECT filePath FROM documents WHERE id = ? AND userId = ?',
      [id, req.user.id]
    );

    if (!existingDocument) {
      return res.status(404).json({
        error: 'Документ не найден',
        message: 'Документ с указанным ID не существует'
      });
    }

    // Удаляем файл с диска
    if (existingDocument.filePath) {
      const filePath = path.join(__dirname, '..', existingDocument.filePath.replace(/^\//, ''));
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    // Удаляем запись из базы данных
    await runQuery(
      'DELETE FROM documents WHERE id = ?',
      [id]
    );

    res.json({
      message: 'Документ успешно удален'
    });

  } catch (error) {
    console.error('Ошибка удаления документа:', error);
    res.status(500).json({
      error: 'Ошибка удаления документа',
      message: 'Не удалось удалить документ'
    });
  }
});

// Скачать документ
router.get('/:id/download', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    const document = await getOne(
      'SELECT filePath, name FROM documents WHERE id = ? AND userId = ?',
      [id, req.user.id]
    );

    if (!document) {
      return res.status(404).json({
        error: 'Документ не найден',
        message: 'Документ с указанным ID не существует'
      });
    }

    const filePath = path.join(__dirname, '..', document.filePath.replace(/^\//, ''));
    
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        error: 'Файл не найден',
        message: 'Файл документа не найден на сервере'
      });
    }

    // Отправляем файл для скачивания
    res.download(filePath, document.name);

  } catch (error) {
    console.error('Ошибка скачивания документа:', error);
    res.status(500).json({
      error: 'Ошибка скачивания документа',
      message: 'Не удалось скачать документ'
    });
  }
});

module.exports = router;

