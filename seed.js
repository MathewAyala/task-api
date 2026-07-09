const { db, Task, User } = require("./models");

async function seed() {
  await db.sync({ force: true });

  const user = await User.create({
    name: "Mathew Ayala",
    email: "someone@example.com",
    password: "password",
    UserId: 95,
    
  });
console.log(user)
  await Task.create({
    title: "Write project proposal",
    priority: 3,
    status: "todo",
    UserId: user.id,
  });
  await Task.create({
    title: "Review pull requests",
    priority: 2,
    status: "doing",
    UserId: user.id,
  });
  await Task.create({ title: "Water the plants", priority: 1, status: "done", UserId: user.id, });

  console.log("Seeded!");
  await db.close();
}
seed();
