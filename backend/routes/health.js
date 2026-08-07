const express = require('express');
const router = express.Router();
const pool = require('../database');

//gets all health records for a pet
router.get('/pet/:pet_id', async (req, res) =>{
    try{
        const [rows] = await pool.query(`
            SELECT *
            FROM health_records
            WHERE pet_id = ?`
            , [req.params.pet_id]
        );
        res.json(rows);
    }catch(err){
        console.error(err.message);
        res.status(500).json({error: err.message});
    }
})

//get health records that are due for a pet 
router.get('/pet/:pet_id/due', async (req, res) =>{
    try{
        const [rows] = await pool.query(`
            SELECT *
            FROM health_records 
            WHERE pet_id = ?
            AND due_date <= DATE_ADD(CURRENT_DATE(), INTERVAL 7 DAY);
            `, [req.params.pet_id]);
        res.json(rows);
    }catch(err){
        console.error(err.message);
        res.status(500).json({error: err.message});
    }
})

//create new health record for pet
router.post('/', async(req, res) =>{
    try {
        const {pet_id, type, title, date_administered, due_date, notes} = req.body;
        const [result] = await pool.query(`
            INSERT INTO health_records
            (pet_id, type, title, date_administered, due_date, notes)
            VALUES (?, ?, ?, ?, ?, ?)`, [pet_id, type, title, date_administered, due_date, notes]
        );
        res.json({health_id: result.insertId, pet_id, type, title, date_administered, due_date, notes});
    }catch (err){
        console.log (err.message);
        res.status(500).json({error: err.message});
    }
})

//update a helath record 
router.put('/:id', async(req, res) =>{
    try{
        const {pet_id, type, title, date_administered, due_date, notes} = req.body;
        await pool.query(`
            UPDATE health_records 
            SET pet_id = ?, type = ?, title = ?, date_administered = ?, due_date = ?, notes = ?
            WHERE record_id = ?`, [pet_id, type, title, date_administered, due_date, notes, req.params.id]
        );
        res.json({message: 'Health record updated successfully'});
    }catch(err){
        console.log(err.message);
        res.status(500).json({error: err.message});
    }
})

//delete a health record
router.delete('/:id', async (req, res) =>{
    try{
        await pool.query(`
            DELETE FROM health_records 
            WHERE record_id = ?`, [req.params.id]
        );
        res.json({message: 'Health record deleted successfully'});
    }catch(err){
        console.log(err.message);
        res.status(500).json({error: err.message});
    }
})

module.exports = router;