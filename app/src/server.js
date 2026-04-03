const express = require('express');
const path = require('path');
const sql = require('mssql');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

const dbConfig = {
    user: "sqladmin",
    password: "Password1234!",
    server: "sql-server-carlos-lab21.database.windows.net",
    database: "ticketsdb",
    options: { encrypt: true, trustServerCertificate: false }
};

app.get('/api/tickets', async (req, res) => {
    try {
        let pool = await sql.connect(dbConfig);
        let result = await pool.request().query('SELECT * FROM Tickets');
        res.json(result.recordset);
    } catch (err) { res.status(500).send(err.message); }
});

app.post('/api/tickets', async (req, res) => {
    try {
        const { titulo, descripcion } = req.body;
        let pool = await sql.connect(dbConfig);
        await pool.request()
            .input('t', sql.VarChar, titulo)
            .input('d', sql.Text, descripcion)
            .query('INSERT INTO Tickets (titulo, descripcion) VALUES (@t, @d)');
        res.status(201).send('Ticket Creado');
    } catch (err) { res.status(500).send(err.message); }
});

app.listen(3000, () => console.log('Server on 3000'));