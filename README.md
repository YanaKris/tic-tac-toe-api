# 🎮 Tic-Tac-Toe API

REST API для классической игры **Крестики-нолики**.  
Проект реализован с использованием **NestJS**, архитектуры с разделением на слои (**domain**, **application**, **infrastructure**) и покрыт тестами (**Jest**).

---

## 🚀 Возможности
- Создание новой игры
- Совершение хода игрока
- Ходы компьютера (AI)
- Проверка состояния игры (активна, победа, ничья)
- Возврат игрового поля в удобном для чтения виде

---

## 📦 Технологии
- [NestJS](https://nestjs.com/) — каркас приложения
- [TypeScript](https://www.typescriptlang.org/) — строгая типизация
- [Jest](https://jestjs.io/) — тестирование
- Используются паттерны: **ООП**, **MVC**, **Domain-driven design (DDD)**, **Clean Architecture**, **DRY**, **SOLID**, **KISS**;

---

## 🔧 Установка и запуск

```bash
# Клонировать репозиторий
git clone https://github.com/username/tic-tac-toe-api.git

cd tic-tac-toe-api

# Установить зависимости
npm install

# Запустить приложение
npm run start:dev

# Запустить unit-тесты
npm run test

# API Endpoints
1. Создать новую игру

POST /game

Пример ответа:

{
  "uuid": "123e4567-e89b-12d3-a456-426614174000",
  "board": [
    [0,0,0],
    [0,0,0],
    [0,0,0]
  ],
  "status": "active"
}

2. Сделать ход

POST /game/:uuid/move

Тело запроса

{
  "x": 1,
  "y": 2
}

Пример ответа

{
  "uuid": "123e4567-e89b-12d3-a456-426614174000",
  "board": [
    [2,0,0],
    [0,1,0],
    [0,0,0]
  ],
  "status": "active"
}
