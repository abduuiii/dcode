const User = require("../models/user.model")

exports.authMiddleware = async (req, res, next) => {
    try {
        if(!req.session || !req.session.user) {
            return res.status(400).json({ success : false, message : "Authentication Required!" });
        }

        const user = await User.findById(req.session.user.id);
        req.user = user;
        next();
    } catch (error) {
        res.status(500).json({ success : false, err : error });
    }
}