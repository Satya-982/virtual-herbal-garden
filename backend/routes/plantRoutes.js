const express = require('express');
const router = express.Router();
const Plant = require('../models/Plant');

// 1. GET ALL PLANTS
router.get('/', async (req, res) => {
    try {
        const plants = await Plant.find();
        res.json(plants);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 2. ADD A NEW PLANT
router.post('/', async (req, res) => {
    const plant = new Plant({
        name: req.body.name,
        scientificName: req.body.scientificName,
        description: req.body.description,
        medicinalUses: req.body.medicinalUses,
        modelUrl: req.body.modelUrl,
        imageUrl: req.body.imageUrl
    });

    try {
        const newPlant = await plant.save();
        res.status(201).json(newPlant);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// 3. DELETE A PLANT
router.delete('/:id', async (req, res) => {
    try {
        await Plant.findByIdAndDelete(req.params.id);
        res.json({ message: "Plant Deleted Successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;