const express = require("express");
const app = express();
const PORT = 3000;
const {db} = require("./models");
const taskRouter = require('./routes/tasks');
const userRouter = require('./routes/users')

app.use(express.json());
app.use('/tasks', taskRouter);
app.use('/users', userRouter);


app.get("/health", (req, res, next) => {
  try {
    res.json({ status: "ok" });
  } catch (error) {
    next(error);
  }
});

async function startApp() {
  await db.sync();

  app.listen(PORT, () => console.log(`The server is running on ${PORT}`));
}

startApp();
