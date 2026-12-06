# Test Results

`npm test` (Jest) runs src/test/*.test.ts. In the build environment Jest/Express could not be installed,
so the two service test files were run with a small stand-in for Jest's matchers (same test code):

```
PASS  menuServices > getAllMenuItems returns all items with the required fields
PASS  menuServices > categories in menu.json are lowercase
PASS  menuServices > getMenuItemById returns the item for a valid id
PASS  menuServices > getMenuItemById returns undefined for an invalid id
PASS  menuServices > filterMenuByCategory returns only items of that category
PASS  menuServices > filterMenuByCategory is case-insensitive
PASS  menuServices > filterMenuByCategory does not mix veg and non-veg
PASS  menuServices > filterMenuByCategory returns [] for an unknown category
PASS  orderServices > getAllOrders returns an array
PASS  orderServices > placeOrder creates an order with a dynamically calculated totalPrice
PASS  orderServices > placeOrder generates a uuid orderId
PASS  orderServices > placeOrder persists the order to orders.json
PASS  orderServices > placeOrder returns null for an invalid itemId
PASS  orderServices > placeOrder returns null for an invalid quantity
PASS  orderServices > updateOrder changes the quantity and recalculates totalPrice
PASS  orderServices > updateOrder returns null for an invalid orderId
PASS  orderServices > deleteOrder removes the order and returns true
PASS  orderServices > deleteOrder returns false for an invalid orderId
PASS  orderServices > concurrent orders are all saved

Tests: 19 passed, 0 failed, 19 total
```
orders.json was identical before and after the run (tests restore it).

On your machine run `npm test` (all tests incl. the API tests should pass) and `bash test-api.sh | tee test-output.txt`.
