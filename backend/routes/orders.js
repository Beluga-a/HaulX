const express = require('express');
const { body, validationResult } = require('express-validator');
const { runQuery, getOne, getAll } = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Получить все заказы пользователя
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { page = 1, limit = 20, status = 'all' } = req.query;
    const offset = (page - 1) * limit;

    let whereClause = 'WHERE o.userId = ?';
    let queryParams = [req.user.id];

    if (status !== 'all') {
      whereClause += ' AND o.status = ?';
      queryParams.push(status);
    }

    // Получаем общее количество заказов
    const countResult = await getOne(
      `SELECT COUNT(*) as total FROM orders o ${whereClause}`,
      queryParams
    );

    // Получаем заказы с пагинацией
    const orders = await getAll(
      `SELECT o.id, o.orderNumber, o.status, o.route, o.cargo, o.weight, o.price, o.truck,
              o.departureDate, o.estimatedDelivery, o.actualDelivery, o.createdAt, o.updatedAt
       FROM orders o ${whereClause}
       ORDER BY o.createdAt DESC
       LIMIT ? OFFSET ?`,
      [...queryParams, parseInt(limit), offset]
    );

    res.json({
      orders,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(countResult.total / limit),
        totalOrders: countResult.total,
        ordersPerPage: parseInt(limit)
      }
    });

  } catch (error) {
    console.error('Ошибка получения заказов:', error);
    res.status(500).json({
      error: 'Ошибка получения заказов',
      message: 'Не удалось получить список заказов'
    });
  }
});

// Получить заказ по ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    const order = await getOne(
      'SELECT * FROM orders WHERE id = ? AND userId = ?',
      [id, req.user.id]
    );

    if (!order) {
      return res.status(404).json({
        error: 'Заказ не найден',
        message: 'Заказ с указанным ID не существует'
      });
    }

    res.json({ order });

  } catch (error) {
    console.error('Ошибка получения заказа:', error);
    res.status(500).json({
      error: 'Ошибка получения заказа',
      message: 'Не удалось получить информацию о заказе'
    });
  }
});

// Создать новый заказ
router.post('/', authenticateToken, [
  body('route')
    .notEmpty()
    .withMessage('Маршрут обязателен'),
  body('cargo')
    .notEmpty()
    .withMessage('Описание груза обязательно'),
  body('weight')
    .notEmpty()
    .withMessage('Вес груза обязателен'),
  body('price')
    .isFloat({ min: 0 })
    .withMessage('Цена должна быть положительным числом'),
  body('truck')
    .notEmpty()
    .withMessage('Тип транспорта обязателен'),
  body('departureDate')
    .optional()
    .isISO8601()
    .withMessage('Дата отправления должна быть в формате ISO 8601'),
  body('estimatedDelivery')
    .optional()
    .isISO8601()
    .withMessage('Предполагаемая дата доставки должна быть в формате ISO 8601')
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

    const { route, cargo, weight, price, truck, departureDate, estimatedDelivery } = req.body;

    // Генерируем номер заказа
    const orderNumber = `HX-${Date.now()}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`;

    // Создаем заказ
    const result = await runQuery(
      `INSERT INTO orders (userId, orderNumber, route, cargo, weight, price, truck, departureDate, estimatedDelivery)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [req.user.id, orderNumber, route, cargo, weight, price, truck, departureDate || null, estimatedDelivery || null]
    );

    // Получаем созданный заказ
    const newOrder = await getOne(
      'SELECT * FROM orders WHERE id = ?',
      [result.id]
    );

    res.status(201).json({
      message: 'Заказ успешно создан',
      order: newOrder
    });

  } catch (error) {
    console.error('Ошибка создания заказа:', error);
    res.status(500).json({
      error: 'Ошибка создания заказа',
      message: 'Не удалось создать заказ'
    });
  }
});

// Обновить заказ
router.put('/:id', authenticateToken, [
  body('route')
    .optional()
    .notEmpty()
    .withMessage('Маршрут не может быть пустым'),
  body('cargo')
    .optional()
    .notEmpty()
    .withMessage('Описание груза не может быть пустым'),
  body('weight')
    .optional()
    .notEmpty()
    .withMessage('Вес груза не может быть пустым'),
  body('price')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Цена должна быть положительным числом'),
  body('truck')
    .optional()
    .notEmpty()
    .withMessage('Тип транспорта не может быть пустым'),
  body('status')
    .optional()
    .isIn(['pending', 'confirmed', 'in_transit', 'delivered', 'cancelled'])
    .withMessage('Неверный статус заказа'),
  body('departureDate')
    .optional()
    .isISO8601()
    .withMessage('Дата отправления должна быть в формате ISO 8601'),
  body('estimatedDelivery')
    .optional()
    .isISO8601()
    .withMessage('Предполагаемая дата доставки должна быть в формате ISO 8601'),
  body('actualDelivery')
    .optional()
    .isISO8601()
    .withMessage('Фактическая дата доставки должна быть в формате ISO 8601')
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

    // Проверяем, существует ли заказ и принадлежит ли он пользователю
    const existingOrder = await getOne(
      'SELECT id FROM orders WHERE id = ? AND userId = ?',
      [id, req.user.id]
    );

    if (!existingOrder) {
      return res.status(404).json({
        error: 'Заказ не найден',
        message: 'Заказ с указанным ID не существует'
      });
    }

    const { route, cargo, weight, price, truck, status, departureDate, estimatedDelivery, actualDelivery } = req.body;
    const updateFields = [];
    const updateValues = [];

    if (route !== undefined) {
      updateFields.push('route = ?');
      updateValues.push(route);
    }
    if (cargo !== undefined) {
      updateFields.push('cargo = ?');
      updateValues.push(cargo);
    }
    if (weight !== undefined) {
      updateFields.push('weight = ?');
      updateValues.push(weight);
    }
    if (price !== undefined) {
      updateFields.push('price = ?');
      updateValues.push(price);
    }
    if (truck !== undefined) {
      updateFields.push('truck = ?');
      updateValues.push(truck);
    }
    if (status !== undefined) {
      updateFields.push('status = ?');
      updateValues.push(status);
    }
    if (departureDate !== undefined) {
      updateFields.push('departureDate = ?');
      updateValues.push(departureDate);
    }
    if (estimatedDelivery !== undefined) {
      updateFields.push('estimatedDelivery = ?');
      updateValues.push(estimatedDelivery);
    }
    if (actualDelivery !== undefined) {
      updateFields.push('actualDelivery = ?');
      updateValues.push(actualDelivery);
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
      `UPDATE orders SET ${updateFields.join(', ')} WHERE id = ?`,
      updateValues
    );

    res.json({
      message: 'Заказ успешно обновлен'
    });

  } catch (error) {
    console.error('Ошибка обновления заказа:', error);
    res.status(500).json({
      error: 'Ошибка обновления заказа',
      message: 'Не удалось обновить заказ'
    });
  }
});

// Удалить заказ
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    // Проверяем, существует ли заказ и принадлежит ли он пользователю
    const existingOrder = await getOne(
      'SELECT id FROM orders WHERE id = ? AND userId = ?',
      [id, req.user.id]
    );

    if (!existingOrder) {
      return res.status(404).json({
        error: 'Заказ не найден',
        message: 'Заказ с указанным ID не существует'
      });
    }

    // Удаляем заказ
    await runQuery(
      'DELETE FROM orders WHERE id = ?',
      [id]
    );

    res.json({
      message: 'Заказ успешно удален'
    });

  } catch (error) {
    console.error('Ошибка удаления заказа:', error);
    res.status(500).json({
      error: 'Ошибка удаления заказа',
      message: 'Не удалось удалить заказ'
    });
  }
});

module.exports = router;

