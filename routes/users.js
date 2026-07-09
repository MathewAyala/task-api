const {User} = require('../models') ;
const router = require('express').Router();

router.get('/', async (req, res) => {
    const users = await User.findAll();
    res.status(200).json(users)
})

router.get('/:id', async (req,res, next) => {
    const id = Number(req.params.id)
    const user = await User.findByPk(id);
    res.status(200).json(user);
})

router.post('/', async (req, res, next) => {
    const newUser = User.create( req.body
    );
    res.status(201).json(newUser)
})

router.patch('/:id', async (req, res, next) => {
    const id = Number(req.params.id);
    const updatedUser = await User.findByPk(id);
    await updatedUser.update(req.body)
    res.json(updatedUser);
})

router.delete('/:id', async (req, res, next) => {
    const id = Number(req.params.id);
    const deletedUser = await User.findByPk(id)
    await deletedUser.destroy();
    res.sendStatus(204)
})


module.exports = router;