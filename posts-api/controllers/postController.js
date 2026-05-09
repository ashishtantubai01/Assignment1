const postModel = require("../models/postModel");

const getPostsUploaded = (req, res) => {

    const page =
        parseInt(req.query.page) || 1;

    const limit =
        parseInt(req.query.limit) || 5;

    const offset =
        (page - 1) * limit;

    postModel.getPostsUploaded(
        limit,
        offset,
        (err, results) => {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: "Database Error"
                });
            }

            res.status(200).json({
                success: true,
                page,
                limit,
                data: results
            });

        }
    );

};

module.exports = {
    getPostsUploaded
};