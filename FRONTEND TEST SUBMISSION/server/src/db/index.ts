import { Sequelize } from 'sequelize';

// Initialize a new Sequelize instance for database connection
const sequelize = new Sequelize(process.env.DB_NAME || '', process.env.DB_USER || '', process.env.DB_PASSWORD || {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'postgres', // or any other dialect you are using
});

// Test the database connection
const testConnection = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connection to the database has been established successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
};

// Export the sequelize instance and the test function
export { sequelize, testConnection };