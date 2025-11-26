import express from 'express';
import pool from '../db.js';

const router = express.Router();

// CREATE APPOINTMENT
router.post('/', async (req, res) => {
  console.log('📨 Received appointment request:', req.body);
  
  try {
    const { 
      userId, 
      citizenName, 
      contactNumber, 
      address, 
      serviceType, 
      date, 
      timeSlot, 
      purpose,
      department 
    } = req.body;

    // Simple validation
    const requiredFields = ['userId', 'citizenName', 'contactNumber', 'serviceType', 'date', 'timeSlot'];
    const missingFields = requiredFields.filter(field => !req.body[field]);
    
    if (missingFields.length > 0) {
      console.log('❌ Missing fields:', missingFields);
      return res.status(400).json({ 
        error: 'Missing required fields',
        missing: missingFields
      });
    }

    // Generate shorter ID to match VARCHAR(50)
    const id = 'APT' + Date.now() + Math.random().toString(36).substr(2, 4);

    console.log('📝 Inserting appointment with ID:', id);

    const query = `
      INSERT INTO appointments 
      (id, user_id, citizenName, contactNumber, address, serviceType, date, timeSlot, purpose, department, status) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')
    `;
    
    const values = [
      id, 
      userId, 
      citizenName, 
      contactNumber, 
      address || '', 
      serviceType, 
      date, 
      timeSlot, 
      purpose || '', 
      department || 'General'
    ];

    console.log('🔍 SQL Query:', query);
    console.log('🔍 Values:', values);

    const [result] = await pool.execute(query, values);

    console.log('✅ Appointment created successfully:', id);
    
    res.status(201).json({ 
      success: true,
      id, 
      message: 'Appointment created successfully',
      userId: userId
    });

  } catch (err) {
    console.error('❌ Database error creating appointment:', err);
    console.error('❌ Error details:', err.message);
    console.error('❌ Error code:', err.code);
    
    res.status(500).json({ 
      error: 'Database error',
      details: err.message,
      code: err.code
    });
  }
});

// GET USER APPOINTMENTS
router.get('/:userId', async (req, res) => {
  console.log('📋 Fetching appointments for user:', req.params.userId);
  
  try {
    const userId = req.params.userId;

    if (!userId) {
      return res.status(400).json({ error: 'User ID is required' });
    }

    const [rows] = await pool.execute(
      `SELECT id, user_id, citizenName, contactNumber, address, serviceType, date, timeSlot, purpose, department, status, createdAt, updatedAt 
       FROM appointments 
       WHERE user_id = ? 
       ORDER BY date DESC, timeSlot DESC`,
      [userId]
    );

    console.log(`✅ Found ${rows.length} appointments for user ${userId}`);
    
    res.json(rows);

  } catch (err) {
    console.error('❌ Database error fetching appointments:', err);
    res.status(500).json({ 
      error: 'Database error',
      details: err.message 
    });
  }
});

// DELETE APPOINTMENT
router.delete('/:appointmentId', async (req, res) => {
  try {
    const appointmentId = req.params.appointmentId;
    console.log('🗑️ Deleting appointment:', appointmentId);
    
    const [result] = await pool.execute(
      'DELETE FROM appointments WHERE id = ?',
      [appointmentId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    console.log('✅ Appointment deleted successfully:', appointmentId);
    res.json({ message: 'Appointment cancelled successfully' });

  } catch (err) {
    console.error('❌ Database error deleting appointment:', err);
    res.status(500).json({ 
      error: 'Database error',
      details: err.message 
    });
  }
});

export default router;