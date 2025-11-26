import express from 'express';
import pool from '../db.js';

const router = express.Router();

// -------------------- GET ALL APPOINTMENTS --------------------
router.get('/appointments', async (req, res) => {
  console.log('📋 Admin fetching all appointments');
  
  try {
    const [rows] = await pool.execute(
      `SELECT id, user_id, citizenName, contactNumber, address, serviceType, date, timeSlot,
       department, purpose, status, createdAt, updatedAt
       FROM appointments ORDER BY createdAt DESC`
    );

    console.log(`✅ Admin found ${rows.length} appointments`);
    res.json(rows);
  } catch(err) { 
    console.error('❌ Admin appointments error:', err);
    res.status(500).json({ error: 'Failed to fetch appointments', details: err.message });
  }
});

// -------------------- APPROVE APPOINTMENT --------------------
router.put('/appointments/:id/approve', async (req, res) => {
  try {
    const id = req.params.id;
    console.log(`✅ Admin approving appointment: ${id}`);
    
    const [result] = await pool.execute(
      `UPDATE appointments SET status='approved', updatedAt=NOW() WHERE id=?`, 
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    res.json({ 
      success: true,
      message: `Appointment ${id} approved successfully`,
      id: id
    });
  } catch(err) { 
    console.error('❌ Approve appointment error:', err);
    res.status(500).json({ error: 'Failed to approve appointment', details: err.message });
  }
});

// -------------------- REJECT APPOINTMENT --------------------
router.put('/appointments/:id/reject', async (req, res) => {
  try {
    const id = req.params.id;
    const { reason } = req.body;
    
    console.log(`❌ Admin rejecting appointment: ${id}`, reason);

    const [result] = await pool.execute(
      `UPDATE appointments SET status='rejected', purpose=?, updatedAt=NOW() WHERE id=?`, 
      [reason || 'Appointment rejected', id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    res.json({ 
      success: true,
      message: `Appointment ${id} rejected`,
      id: id,
      reason: reason
    });
  } catch(err) { 
    console.error('❌ Reject appointment error:', err);
    res.status(500).json({ error: 'Failed to reject appointment', details: err.message });
  }
});

// -------------------- COMPLETE APPOINTMENT --------------------
router.put('/appointments/:id/complete', async (req, res) => {
  try {
    const id = req.params.id;
    console.log(`🏁 Admin completing appointment: ${id}`);
    
    const [result] = await pool.execute(
      `UPDATE appointments SET status='completed', updatedAt=NOW() WHERE id=?`, 
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    res.json({ 
      success: true,
      message: `Appointment ${id} marked as completed`,
      id: id
    });
  } catch(err) { 
    console.error('❌ Complete appointment error:', err);
    res.status(500).json({ error: 'Failed to complete appointment', details: err.message });
  }
});

export default router;