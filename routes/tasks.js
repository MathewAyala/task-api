const { Task } = require("../models");
const router = require("express").Router();
const { Op } = require("sequelize");

async function requireTitle(req, res, next) {
  if (!req.body.title) {
    console.log("error: title is required");
    return res.status(400).json();
  }
  next();
}

router.get("/", async (req, res, next) => {
  const { search, status, minPriority } = req.query;
  const where = {};

  if (status) {
    where.status = status; //for the exact match
  }
  if (search) {
    where.title = { [Op.iLike]: `%${search}%` }; // it contains...this is case sensitive
  }
  if (minPriority) {
    where.priority = { [Op.gte]: Number(minPriority) };
  }

  const tasks = await Task.findAll({ where });
  res.status(200).json(tasks);
});

router.get("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const task = await Task.findByPk(id);
    if (!task) return res.status(404).send();
    res.status(200).json(task);
  } catch (err) {
    next(err);
  }
});

router.post("/", requireTitle, async (req, res, next) => {
  try {
    // const {title, priority, status} = req.body;
    const newTask = Task.create(
      req.body,
      // title,
      // priority,
      // status
    );
    res.status(201).json(newTask);
  } catch (err) {
    if (err.name === "SequelizeValidationError") {
      return res.status(400).json({ error: err.errors[0].message });
    }
    next(err);
  }
});

router.patch("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const updatedTask = await Task.findByPk(id);
    await updatedTask.update(req.body);
    res.json(updatedTask);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const deletedTask = await Task.findByPk(id);
    await deletedTask.destroy();
    res.sendStatus(204);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
