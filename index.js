require('dotenv').config();
const express = require("express");
const app = express();
const cors = require("cors");
const path = require("path");
const connectDB = require("./db/connectdb");
const cookieParser = require("cookie-parser");
const csrf = require("csurf");
app.use(express.static('public'))
const helmet = require('helmet');
const  rateLimit = require('express-rate-limit');
app.use(helmet());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello, World with Helmet!');
});




const limiter= rateLimit({
  windowMs: 1000*60,
  max:400,
  message:"long time search"
  
})

// Apply to all requests
app.use(limiter);

// Apply to specific routes
app.use('/api/', limiter);
const {registration,login,alldata} = require("./controllers/crudControllers");

const DATABASE_URL = "mongodb://localhost:27017/crud";
connectDB(DATABASE_URL);

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// EJS setup
// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));

// // CSRF setup
// const csrfProtection = csrf({ cookie: true });

// app.get("/registration", csrfProtection, (req, res) => {
//   res.render("singup", { csrfToken: req.csrfToken() });
// });

// app.post("/registration", csrfProtection, (req, res) => {
//   res.send(req.body);
// });

// app.get("/login", (req, res) => {
//   res.render("login");
// });

// // Routes
// app.get("/all", getAllRecords);
// app.post("/add", uploads.single("profile_pic"), getnewRecords);
// app.delete("/delete/:id", deleteRecorad);
// app.put("/update/:id", uploads.single("profile_pic"), updatedData);

app.get("/all",alldata)
app.post("/registration", registration);
app.post("/login", login);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
