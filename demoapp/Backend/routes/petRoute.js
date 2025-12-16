import express from 'express'
import Pet from '../model/Pet.js';
import authMiddleware from '../middleware/verifyToken.js'

const router = express.Router()

router.get("/pets", authMiddleware, async (req, res) => {
    try {
        const pets = await Pet.find({ status: "Available" });
        res.status(200).json(pets);
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
});

router.post("/adopt/:petId", authMiddleware, async (req, res) => {
    const existing = await Adoption.findOne({
        pet: req.params.petId,
        user: req.userId,
    });
    if (existing) {
        return res.status(400).json({ message: "Already applied" });
    }
    const application = new Adoption({
        pet: req.params.petId,
        user: req.userId,
    });
    await application.save();
    res.status(201).json({ message: "Application submitted" });
});


export default router;