const Dog = require("../models/Dog");

// Create a new dog listing
exports.createDog = async (req, res) => {
  try {
    const dog = new Dog(req.body);
    await dog.save();
    res.status(201).json(dog);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all dogs
exports.getAllDogs = async (req, res) => {
  try {
    const dogs = await Dog.find();
    res.json(dogs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get a single dog by ID
exports.getDogById = async (req, res) => {
  try {
    const dog = await Dog.findById(req.params.id);
    if (!dog) return res.status(404).json({ error: "Dog not found" });
    res.json(dog);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update a dog
exports.updateDog = async (req, res) => {
  try {
    const dog = await Dog.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });
    if (!dog) return res.status(404).json({ error: "Dog not found" });
    res.json(dog);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete a dog
exports.deleteDog = async (req, res) => {
  try {
    const dog = await Dog.findByIdAndDelete(req.params.id);
    if (!dog) return res.status(404).json({ error: "Dog not found" });
    res.json({ message: "Dog deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


