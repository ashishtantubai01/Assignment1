const db = require("../config/db");

const getPostsUploaded = (
    limit,
    offset,
    callback
) => {

    const query = `
        SELECT *
        FROM Posts
        ORDER BY post_dt DESC
        LIMIT ? OFFSET ?
    `;

    db.query(
        query,
        [limit, offset],
        callback
    );
};

module.exports = {
    getPostsUploaded
};