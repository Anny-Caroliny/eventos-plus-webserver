const path = require("node:path");

module.exports = {
    index: (req, res) => {
        res.sendFile(path.joins(__dirname, "../views/home.html"))
    }
}