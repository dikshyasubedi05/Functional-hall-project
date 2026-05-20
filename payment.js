const express = require('express');
const router = express.Router();

const stripe = require('stripe')('sk_test_12345');

router.post('/payment', async (req, res) => {

   const paymentIntent = await stripe.paymentIntents.create({
      amount: 50000,
      currency: 'aud'
   });

   res.send(paymentIntent);
});

module.exports = router;