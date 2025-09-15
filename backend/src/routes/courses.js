const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', async (req, res) => {
  const courses = await db.Course.findAll();
  return res.json({ courses });
});

module.exports = router;
