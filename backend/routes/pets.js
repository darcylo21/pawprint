const express = require('express');
const router = express.Router();
const pool = require('../database');

router.get('/', async (req, res) =>{
    try{
        const [rows] = await pool.query(`
            SELECT * 
            FROM pets`
        );
        res.json(rows);
    }catch(err){
        console.error(err.message);
        res.status(500).json({error: err.message});
    }
})

router.get('/:id', async (req, res) =>{
    try{
        const [rows] = await pool.query(`
            SELECT * 
            FROM pets
            WHERE pet_id = ?       
            `, [req.params.id]
        );
        res.json(rows[0]); 
    }catch(err){
        console.error(err.message);
        res.status(500).json({error: err.message});
    }
})

router.post('/', async (req, res) =>{
    try{
        const { name, species, breed, size, birthday} = req.body;
        const [result] = await pool.query(
        `INSERT INTO pets 
        (name, species, breed, size, birthday)
        VALUES (?, ?, ?, ?, ?)
        `, [name, species, breed, size, birthday]
        );
        res.json({ pet_id: result.insertId, name, species, breed, size, birthday});
    }catch(err){
        console.error(err.message);
        res.status(500).json({error: err.message});
    }
})

router.put('/:id', async (req, res) =>{
    try{
        const { name, species, breed, size, birthday} = req.body;
        await pool.query(
            `UPDATE pets
            SET name = ?, species = ?, breed = ?, size = ?, birthday = ?
            WHERE pet_id = ?`, [name, species, breed, size, birthday, req.params.id]
        );
        res.json({ message: 'Pet updated successfully' });
    }catch(err){
        console.error(err.message);
        res.status(500).json({error: err.message});
    }
})

router.delete('/:id', async (req, res) => {
    try {
        // Delete related records first (foreign key constraints)
        await pool.query(`DELETE FROM health_records WHERE pet_id = ?`, [req.params.id]);
        await pool.query(`DELETE FROM daily_logs WHERE pet_id = ?`, [req.params.id]);
        await pool.query(`DELETE FROM calendar_logs WHERE pet_id = ?`, [req.params.id]);

        await pool.query(`DELETE FROM pets WHERE pet_id = ?`, [req.params.id]);

        res.json({ message: 'Pet deleted successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;