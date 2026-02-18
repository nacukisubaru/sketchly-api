# Sketchly API

API для работы с canvas-проектами. NestJS + MongoDB + Mongoose.

## Установка

```bash
npm install
```

## Настройка

Скопируйте `.env.example` в `.env` и укажите строку подключения к MongoDB:

```bash
cp .env.example .env
```

## Запуск

```bash
# Development
npm run start:dev

# Production
npm run build && npm run start:prod
```

## API

### GET /canvases/:id

Получение canvas по числовому ID (например, `/canvases/1`).

**Ответ** (без `_id` и `__v`):

```json
{
  "id": 1,
  "name": "Canvas 1",
  "width": 1080,
  "height": 1080,
  "layers": [
    {
      "id": "layer1",
      "name": "Background",
      "order": 0,
      "isHidden": false,
      "isLocked": false,
      "objects": [
        {
          "id": "obj1",
          "type": "text",
          "x": 100,
          "y": 150,
          "width": 300,
          "height": 100,
          "rotation": 0,
          "opacity": 1,
          "zIndex": 1,
          "path": "unsplash/photos/2",
          "style": {
            "fontSize": 32,
            "fontFamily": "Arial",
            "fill": "#000000"
          }
        }
      ]
    }
  ]
}
```

## Создание тестовых данных

Используйте seed-скрипт:

```bash
npm run seed
```

Или вручную в MongoDB (счётчик для `id` создаётся автоматически при seed):

```javascript
// Сначала получить следующий id из счётчика
db.counters.updateOne(
  { name: "canvasId" },
  { $setOnInsert: { name: "canvasId", seq: 0 } },
  { upsert: true }
);
const counter = db.counters.findOneAndUpdate(
  { name: "canvasId" },
  { $inc: { seq: 1 } },
  { returnDocument: "after" }
);

db.canvases.insertOne({
  id: counter.seq,
  name: "Canvas 1",
  width: 1080,
  height: 1080,
  layers: [{
    id: "layer1",
    name: "Background",
    order: 0,
    isHidden: false,
    isLocked: false,
    objects: [{
      id: "obj1",
      type: "text",
      x: 100,
      y: 150,
      width: 300,
      height: 100,
      rotation: 0,
      opacity: 1,
      zIndex: 1,
      path: "unsplash/photos/2",
      style: { fontSize: 32, fontFamily: "Arial", fill: "#000000" }
    }]
  }]
})
```

Получите canvas через `GET /canvases/1` (где 1 — значение `id`).
