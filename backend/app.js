const express = require('express');
const cors = require('cors');

const petsRouter = require('./routes/pets');
const dailyLogsRouter = require('./routes/daily');
const healthRecordsRouter = require('./routes/health');
const calendarEventsRouter = require('./routes/calendar');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Backend is working!');
});

app.use('/pets', petsRouter);
app.use('/daily', dailyLogsRouter);
app.use('/health', healthRecordsRouter);
app.use('/calendar', calendarEventsRouter);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});