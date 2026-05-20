const express = require('express');
const app = express();

app.use(express.json());

const stripe = require('stripe')('sk_test_12345');

app.post('/payment', async (req, res) => {

   const paymentIntent = await stripe.paymentIntents.create({
      amount: 50000,
      currency: 'aud'
   });

   res.send(paymentIntent);
});

app.listen(5000, () => {
   console.log('Server running on port 5000');
});