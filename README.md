# Node.js Authentication API
A simple authentication API built using Node.js, Express.js and MySQL.

## Features
- User Registration
- User Login
- Password Hashing using bcrypt
- MySQL Database Integration

## Technologies used
- Node.js
- Express.js
- MySQL
- bcrypt

## Intsallation 
clone the repo:
```bash
git clone https://github.com/anandmanchala3737-web/Authentication-API.git
```
Navigate to the file:
```bash
cd Authentication-API
```
Install dependencies:
```bash
npm install
```
Start the server:
```bash
nodemon Authentication-API.js
```

## Configure MySQL Database
Make sure MySQL is installed and running
Create a database:
```bash
CREATE DATABASE <Name_as_your_choice>
```
Select the database:
```bash
use <Database_name>
```
Create the users table:
```bash
CREATE TABLE signin (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL
);
```
- MAKE SURE TO REPLACE THE 'PASSWORD & DATABASE' NAME WITH YOUR PASSWORD AND DATABASE NAME IN THE Authentication-API.jS

## API Endpoints
### Signup
POST '/signin'

### Login 
POST '/login'

## License
Open-source project for learning purposes. 