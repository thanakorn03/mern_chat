// Example controller
const getExampleData = (req, res) => {
  try {
    res.status(200).json({
      success: true,
      message: 'Data retrieved successfully',
      data: []
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

module.exports = {
  getExampleData
};
