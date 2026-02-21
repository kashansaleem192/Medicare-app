const express = require('express');
const router = express.Router();

const { readData, writeData } = require('../utils/fileHandler');

// Get all users
router.get('/', (req, res) => {
  const users = readData('users.json');
  res.json(users);
});

// Create user
router.post('/', (req, res) => {
  const users = readData('users.json');
  
  const newUser = {
    id: Date.now().toString(),
    ...req.body
  };

  users.push(newUser);
  writeData('users.json', users);

  res.json(newUser);
});

module.exports = router;