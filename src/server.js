import express from 'express';
import multer from 'multer';
import ffmpeg from 'fluent-ffmpeg';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';

dotenv.config();
const app = express();
const upload = multer({ dest: 'uploads/' });

app.get('/', (req, res) => {
    res.send('Video dubbing API is running!');
});

app.post('/upload', upload.single("video"), async (req, res) => {
    const filePath = req.file.path;
    console.log("Uploaded..", filePath);
    res.json({message: "File received", path: filePath});

});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});