const express = require("express");
const cors = require("cors");
const sql = require("mysql2");
const bcrypt = require("bcrypt");
const dotenv = require('dotenv')
dotenv.config();
const app = express();
app.use(express.json()); //using json
app.use(cors()); //using cors when front & back ends are diff local hosts

// CONNECTION TO SQL DATABASE
const db = sql.createConnection({
  host: "localhost",
  user: "root",
  password: process.env.PASSWORD,
  database: process.env.db_name,
});
// Connect db
db.connect((err) => {
  if (err) {
    console.log("Database is not connected", err);
    return;
  }
  console.log("Database is connected");
});
// promise for execute
const promiseDb = db.promise();


// signin route
app.post("/signin", async (req, res) => {
  const { username, password } = req.body;

    if (!username || !password) {  //checks the data valid or ''
      return res.send("Enter valid data");
    }

    const [users] = await promiseDb.execute(  //search for a username 
      "select * from signin where name= ?",
      [username]
    );

    if (users.length !== 0) {                 // if username exists return mess
      return res.send("Username is already exist");
    }

  const hashPass = await bcrypt.hash(password, 10);  //convert the pass to hash

  // insert the name and hashpass
  console.log(req.body);
  promiseDb.execute(
    "insert into signin(name, password) values(?,?)",
    [username, hashPass],
    (err) => {
      if (err) {
        console.log("error occured", err);
        return;
      }
      console.log("data is inserted");
    }
  );

  res.status(201).send("Signin successfully");
});

//login route
app.post("/login", async (req, res) => {

  try {
    const { username, password } = req.body;

    if (!username || !password) { //checks the data valid or ''
      return res.send("Enter valid data");
    }

    // search for the specific username
    const [users] = await promiseDb.execute(
      "select * from signin where name= ?",
      [username]
    );

    if (users.length === 0) {           // if no username is found return mess
      return res.send("Invalid username or password");
    }

    const user = users[0]; //stores the sql query ----second one is metadata of the queary

    const ismatch = await bcrypt.compare(password, user.password); //compare the passwords

    if (!ismatch) {
      return res.send("password is incorrect!");    //if not matchs return mess 
    }

    res.send("login successfully");

  } catch (err) {
    console.error(err);
  }
});

app.listen(3000, () => {          //port No. and for run server
  console.log("server is working....");
});
