const express = require('express');
const router = express.Router();
const pool = require('../database');

//get all the calendar logs for a certain pet 
router.get('/pet/:pet_id', async (req, res) =>{
    try{
        const [rows] = await pool.query(`
            SELECT calendar_logs. *, pets.name AS pet_name 
            FROM calendar_logs
            JOIN pets ON calendar_logs.pet_id = pets.pet_id
            WHERE pet_id = ?`, [req.params.pet_id]
        );
        res.json(rows);
    }catch(err){
        console.log(err.message);
        res.status(500).json({error: err.message});
    }
})

//get calendar logs that are upcoming for a pet
router.get('/upcoming', async (req, res) =>{
    try{
        const [rows] = await pool.query(`
            SELECT calendar_logs. *, pets.name AS pet_name 
            FROM calendar_logs 
            JOIN pets ON calendar_logs.pet_id = pets.pet_id
            WHERE event_date >= CURDATE() ORDER BY event_date ASC
            `);
        res.json(rows);
    }catch(err){
        console.error(err.message);
        res.status(500).json({error: err.message});
    }
})

//create a new calendar log for a pet
router.post('/', async (req, res) =>{
    try{
        const {pet_id, type, title, notes, event_date, event_time} = req.body;
        const [result] = await pool.query(`
            INSERT INTO calendar_logs
            (pet_id, type, title, notes, event_date, event_time)
            VALUES (?, ?, ?, ?, ?, ?)`, [pet_id, type, title, notes, event_date, event_time]
        );
        res.json({calendar_log_id: result.insertId, pet_id, type, title, notes, event_date, event_time});
    }catch(err){
        console.error(err.message);
        res.status(500).json({error: err.message});
    }
})

//update a calendar log for a pet
router.put('/:id', async (req, res) =>{
    try{
        const {pet_id, type, title, notes, event_date, event_time} = req.body;
        await pool.query(`
            UPDATE calendar_logs
            SET pet_id = ?, type = ?, title = ?, notes = ?, event_date = ?, event_time = ?
            WHERE log_id = ?`, [pet_id, type, title, notes, event_date, event_time, req.params.id]
        );
        res.json({message: 'Calendar log updated successfully'});
    }catch(err){
        console.error(err.message);
        res.status(500).json({error: err.message});
    } 
})

//delete a calendar log for a pet
router.delete('/:id', async (req, res) =>{
    try{
        await pool.query(`
            DELETE FROM calendar_logs
            WHERE calendar_log_id = ?`, [req.params.id]
        );
        res.json({message: 'Calendar log deleted successfully'});
    }catch(err){
        console.error(err.message);
        res.status(500).json({error: err.message});
    }   
})

module.exports = router;