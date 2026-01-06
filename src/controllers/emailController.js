const emailService = require('../services/emailService');

exports.generateTemplate = async (req, res) => {
    const { purpose, recipient_name, tone } = req.body;

    if (!purpose || !recipient_name || !tone) {
        return res.status(400).json({
            error: "Missing required fields: purpose, recipient_name, tone"
        });
    }

    try {
        const result = await emailService.generateEmail(purpose, recipient_name, tone);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
