import express from 'express';

const app = express();
app.use(express.json());

app.get('/customers/validate-phone', (req, res) => {
  const phone = (req.query.phone || '').replace(/\D/g, '');
  const found = phone.length >= 10;

  if (!found) {
    return res.json({ found: false });
  }

  return res.json({
    found: true,
    customerId: `crm-customer-${phone}`,
    name: `Cliente ${phone}`
  });
});

app.post('/interactions', (req, res) => {
  return res.status(201).json({
    success: true,
    interactionId: `int-${Date.now()}`,
    received: req.body
  });
});

app.listen(5001, () => {
  console.log('Mock CRM listening on 5001');
});
