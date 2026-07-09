const {Task} = require('../models')
const router = require('express').Router();

router.get('/', async (req,res, next) => {
    const tasks = await Task.findAll();
    res.status(200).json(tasks)
})

router.get('/:id', async (req,res, next) => {
    const id = Number(req.params.id)
    const task = await Task.findByPk(id)
    res.status(200).json(task)
})

router.post('/', async (req, res, next) => {
    // const {title, priority, status} = req.body;
    const newTask = Task.create( req.body
        // title, 
        // priority, 
        // status
    );
    res.status(201).json(newTask)
})

router.patch('/:id', async (req, res, next) => {
    const id = Number(req.params.id);
    const updatedTask = await Task.findByPk(id);
    await updatedTask.update(req.body)
    res.json(updatedTask);
})

router.delete('/:id', async (req, res, next) => {
    const id = Number(req.params.id);
    const deletedTask = await Task.findByPk(id)
    await deletedTask.destroy();
    res.sendStatus(204)
})

module.exports = router;