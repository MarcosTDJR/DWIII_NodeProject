const Sequelize = require('sequelize');

const sequelize = new Sequelize({
    dialect:'sqlite',
    storage:'app.db'
})

sequelize.sync(); 

module.exports = sequelize;