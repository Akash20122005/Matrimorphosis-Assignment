# Online Food Ordering Backend System

Node.js + TypeScript + Express REST API. Data is stored in JSON files (no database).

## Run
```bash
npm install
npm run dev        # development (nodemon)   | npm start -> ts-node
npm test           # jest test cases
```
Production: `npm run build && npm run production` (run from the project root).

Open http://localhost:3000 for the web page.

## .env
```
PORT=3000
APP_NAME=Online Food Ordering System
```

## Folder structure
```
src/
  controllers/  menuController.ts, orderController.ts   (request -> service -> response)
  data/         menu.json, orders.json                  (JSON "database")
  models/       MenuItem.ts, Order.ts
  routes/       menuRoutes.ts, orderRoutes.ts
  services/     menuServices.ts, orderServices.ts       (all business logic, async)
  test/         menuServices.test.ts, orderServices.test.ts, api.test.ts
  utils/        fileHandler.ts                          (readJsonFile / writeJsonFile)
  server.ts                                             (express, middleware, routes, listen)
public/index.html                                       (static web page)
```

## API
| Method | Endpoint | Description |
|---|---|---|
| GET | /health | Health check |
| GET | /menu | All menu items |
| GET | /menu/:id | One item (404 if unknown) |
| GET | /menu?category=veg | Filter by category (veg, non-veg, beverages) |
| POST | /orders | `{ "itemId": "F101", "quantity": 2 }` -> 201, totalPrice = price x quantity |
| GET | /orders | All orders |
| PUT | /orders/:id | `{ "quantity": 3 }` -> updated order, totalPrice recalculated |
| DELETE | /orders/:id | Cancel order |

Exported service functions: `getAllMenuItems`, `getMenuItemById`, `filterMenuByCategory`,
`getAllOrders`, `placeOrder`, `updateOrder`, `deleteOrder` (named exports, async).

Postman: import `postman_collection.json` (requests are in the recommended order).
curl: `bash test-api.sh`.
