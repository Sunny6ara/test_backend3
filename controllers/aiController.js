const Employee = require('../models/Employee');
const { generateRecommendation } = require('../utils/aiHelper');

const getEmployeeRecommendation = async (req, res) => {
  try {
    const { id } = req.body;
    if (!id) {
      return res.status(400).json({ message: 'Employee ID is required' });
    }

    const employee = await Employee.findById(id);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    const recommendation = await generateRecommendation(employee);
    res.json({ recommendation });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getEmployeeRecommendation };
