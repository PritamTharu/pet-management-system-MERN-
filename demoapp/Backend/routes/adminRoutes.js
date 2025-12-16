import express from "express";
import Pet from "../model/Pet.js";
import Adoption from "../model/Adoption.js";
import authMiddleware from "../middleware/verifyToken.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

router.post("/pets", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const pet = new Pet(req.body);
        await pet.save();
        res.status(201).json(pet);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}
);

router.get("/adoptions", authMiddleware, adminMiddleware, async (req, res) => {
    const requests = await Adoption.find().populate("pet").populate("user", "email");
    res.status(200).json(requests);
}
);

router.put("/adoptions/:id",authMiddleware,adminMiddleware, async (req, res) => {
        const { status } = req.body;
        if (!["Approved", "Rejected"].includes(status)) {
            return res.status(400).json({ message: "Invalid status" });
        }
        const adoption = await Adoption.findById(req.params.id);
        if (!adoption) {
            return res.status(404).json({ message: "Application not found" });
        }
        adoption.status = status;
        await adoption.save();
        if (status === "Approved") {
            await Pet.findByIdAndUpdate(adoption.pet, {
                status: "Adopted",
            });
        }
        res.status(200).json({ message: "Status updated" });
    }
);

export default router;
