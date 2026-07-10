const express = require("express");
const app = express();
const PORT = 3000;
const {db} = require("./models");
const taskRouter = require('./routes/tasks');
const userRouter = require('./routes/users')

app.use(express.json());

app.use(logger);

app.use('/tasks', taskRouter);
app.use('/users', userRouter);

app.use(errorHandler);



// app.get("/health", (req, res, next) => {
//   try {
//     res.json({ status: "ok" });
//   } catch (error) {
//     next(error);
//   }
// });

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

async function logger(req, res, next){
  await console.log(">>>Checking request method", req.method, req.originalUrl )
  // res.status(404).json({error: "Not found"});
  next();
}
async function errorHandler(err, req, res, next){
    await console.log('>>>>',err.message )
    res.status(500).json({ error: "Something went wrong"});
}

async function startApp() {
  await db.sync();

  app.listen(PORT, () => console.log(`The server is running on ${PORT}`));
}

startApp();
