To test the backend apis


View orders
GET: http://localhost:5000/api/products
to get the list of all products

To create products
Post:http://localhost:5000/api/products
{
  "name": "Drone Battery",
  "sku": "DB001",
  "price": 1800,
  "stock": 20
}


To order products
productId:6924065214de4f648ee910bb

Post:http://localhost:5000/api/orders
{
  "customerName": "Hawk Aero",
  "items": [
    { "productId": "<ID of Product>", "quantity": 3 }
  ]
}


GET PRODUCTS AGAIN
GET: http://localhost:5000/api/products


LIST ALL ORDERS
Get: http://localhost:5000/api/orders


GET SPECIFIC ORDER
Get: http://localhost:5000/api/orders/<orderId>
