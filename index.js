const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(cors({ optionsSuccessStatus: 200 }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/source', (req, res) => {
  res.type('text/plain').sendFile(path.join(__dirname, 'index.js'));
});

app.get('/api/:date?', (req, res) => {
  const dateInput = req.params.date;
  let date;

  if (dateInput === undefined) {
    date = new Date();
  } else {
    date = new Date(dateInput);
    if (Number.isNaN(date.getTime()) && /^\d+$/.test(dateInput)) {
      date = new Date(Number(dateInput));
    }
  }

  if (Number.isNaN(date.getTime())) {
    return res.json({ error: 'Invalid Date' });
  }

  return res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});

const listener = app.listen(process.env.PORT || 3000, () => {
  console.log('Your app is listening on port ' + listener.address().port);
});
