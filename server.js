const express = require('express');
const bodyParser = require('body-parser');
const redis = require('redis');
const path = require('path');

const app = express();
let client = null;

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/order', async (req, res) => {

    let order = req.body

    res.json({ status: 'order complete!' });
});

app.get('/orders', async (req, res) => {

    let keys = await client.keys("order:*");
    let orders = [];

    for (let key of keys) {
      let data = await client.get(key);
      orders.push({ id: key, ...JSON.parse(data) });
    }

    res.json(orders);
});

app.listen(3000, () => console.log('Server running...'));
