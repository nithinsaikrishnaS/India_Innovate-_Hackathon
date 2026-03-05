const User = require('../models/User');

// @desc    Approve a user account
// @route   POST /api/admin/approve-user
// @access  Private/SuperAdmin
exports.approveUser = async (req, res) => {
    try {
        const user = await User.findById(req.body.userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        user.isApproved = true;
        await user.save();

        res.json({ message: `User ${user.name} approved successfully`, user });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Deactivate a user account
// @route   POST /api/admin/deactivate-user
// @access  Private/SuperAdmin
exports.deactivateUser = async (req, res) => {
    try {
        const user = await User.findById(req.body.userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        user.isActive = false;
        await user.save();

        res.json({ message: `User ${user.name} deactivated`, user });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Change a user's role
// @route   POST /api/admin/change-role
// @access  Private/SuperAdmin
exports.changeRole = async (req, res) => {
    const { userId, newRole } = req.body;
    const validRoles = ['SUPER_ADMIN', 'MANUFACTURER', 'DISTRIBUTOR', 'PHARMACY', 'HOSPITAL', 'REGULATOR', 'PATIENT'];

    if (!validRoles.includes(newRole)) {
        return res.status(400).json({ message: 'Invalid role' });
    }

    try {
        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        user.role = newRole;
        await user.save();

        res.json({ message: `User ${user.name} role updated to ${newRole}`, user });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
