const express = require('express');
const supabase = require('../config/supabase');

const router = express.Router();

// Ambientes distintos com patrimônios ativos, via função SQL listar_ambientes()
router.get('/', async (req, res, next) => {
  try {
    const { data, error } = await supabase.rpc('listar_ambientes');
    if (error) throw error;
    res.json({ data });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
