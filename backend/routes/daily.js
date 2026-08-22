const express = require('express');
const router = express.Router();
const pool = require('../database');

//get all the daily logs  
router.get('/', async (req, res) =>{
    try{
        const [rows] = await pool.query(`
            SELECT daily_logs.*, pets.name AS pet_name
            FROM daily_logs
            JOIN pets ON daily_logs.pet_id = pets.pet_id`
        );
        res.json(rows);
    }catch(err){
        console.log(err.message);
        res.status(500).json({error: err.message});
    }
})

//get all the daily logs over the past week
router.get ('/week', async (req, res) =>{
    try{
        const [rows] = await pool.query(`
            SELECT daily_logs.*, pets.name AS pet_name
            FROM daily_logs
            JOIN pets ON daily_logs.pet_id = pets.pet_id
            WHERE daily_logs.log_date BETWEEN DATE_SUB(CURRENT_DATE(), INTERVAL 7 DAY) AND CURRENT_DATE()`);
        res.json(rows);
    }catch(err){
        console.log(err.message);
        res.status(500).json({error: err.message})
    }
})

//get all the daily logs for a certain pet 
router.get('/pet/:pet_id', async (req, res) =>{
    try{
        const [rows] = await pool.query(`
            SELECT daily_logs.*, pets.name AS pet_name
            FROM daily_logs
            JOIN pets ON daily_logs.pet_id = pets.pet_id
            WHERE daily_logs.pet_id = ?`, [req.params.pet_id]
        );
        res.json(rows);
    }catch(err){
        console.log(err.message);
        res.status(500).json({error: err.message});
    }
})

//get daily logs of a certain pet over the past week
router.get ('/pet/:pet_id/week', async (req, res) =>{
    try{
        const [rows] = await pool.query(`
            SELECT daily_logs.*, pets.name AS pet_name
            FROM daily_logs
            JOIN pets ON daily_logs.pet_id = pets.pet_id
            WHERE daily_logs.pet_id = ?
            AND log_date BETWEEN DATE_SUB(CURRENT_DATE(), INTERVAL 7 DAY) AND CURRENT_DATE()`, [req.params.pet_id]
        );
        res.json(rows);
    }catch(err){
        console.log(err.message);
        res.status(500).json({error: err.message})
    }
})

//get a single daily log by id
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT daily_logs.*, pets.name AS pet_name
            FROM daily_logs
            JOIN pets ON daily_logs.pet_id = pets.pet_id
            WHERE daily_logs.daily_id = ?`
            , [req.params.id]
        );
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Daily log not found' });
        }
        res.json(rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: err.message });
    }
});

//create a new daily log for a pet
router.post('/', async (req, res) => {
  try {
        const { pet_id, log_date, weight, diet, restroom_break, mood, notes } = req.body;
            const [result] = await pool.query(`
            INSERT INTO daily_logs
            (pet_id, log_date, weight, diet, restroom_break, mood, notes)
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [pet_id, log_date, weight, diet, restroom_break, mood, notes]
        );
        res.json({ daily_id: result.insertId, pet_id, log_date, weight, diet, restroom_break, mood, notes });
    } catch (err) {
        console.log(err.message);
        res.status(500).json({ error: err.message });
     }
});

//update a daily log for a pet
router.put('/:id', async (req, res) => {
  try {
        const { pet_id, log_date, weight, diet, restroom_break, mood, notes } = req.body;
        const [result] = await pool.query(`
            UPDATE daily_logs
            SET pet_id = ?, log_date = ?, weight = ?, diet = ?, restroom_break = ?, mood = ?, notes = ?
            WHERE daily_id = ?`,
            [pet_id, log_date, weight, diet, restroom_break, mood, notes, req.params.id]
        );
        res.json({ message: 'Daily log updated successfully' });
    } catch (err) {
        console.log(err.message);
        res.status(500).json({ error: err.message });
    }
});

//delete a daily log for a pet
router.delete('/:id', async (req, res) =>{
    try{
        await pool.query(`
            DELETE FROM daily_logs
            WHERE daily_id = ?`, [req.params.id]
        );
        res.json({message: 'Daily log deleted successfully'});
    }catch(err){
        console.log(err.message);
        res.status(500).json({error: err.message});
    }
})

module.exports = router;