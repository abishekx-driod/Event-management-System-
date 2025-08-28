import Registration from "../models/Registration.js";

export const registerUser = async (req, res) => {
  try {
    const registration = new Registration(req.body);
    await registration.save();
    res.status(201).json(registration);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const getUserRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({ user: req.params.userId }).populate("event");
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const cancelRegistration = async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id);
    if (!registration) return res.status(404).json({ message: "Registration not found" });

    registration.status = "cancelled";
    await registration.save();

    res.json({ message: "Registration cancelled", registration });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
