import express from 'express';

const app = express();
const PORT = 5111;

app.listen(PORT, () => {
    console.log(`server is running at PORT ${PORT}`);
    
})

app.all('/', (req, res) => {
    res.send('I am UP');
})