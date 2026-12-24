import express from 'express';
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

let data = "Initial data";
let waitingList = [];

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
})

app.get('/getData', (req, res) => {
    if(data !== req.query.lastData) {
        res.json({
            data
        })
    }
    else {
        waitingList.push(res);
    }
})

app.get('/updateData', (req, res) => {
    data = req.query.data;
    while(waitingList.length > 0) {
        let storedRes = waitingList.pop();
        storedRes.json({
            data
        })
    }
})

app.listen(3000, () => {
    console.log('Server is running on port 3000');
})

