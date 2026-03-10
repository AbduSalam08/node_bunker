import express from "express";
const app = express();
import users from "./data/data.js";

app.listen(3000, "localhost", () => {
  console.log("Server is running on port 3000");
});

app.get("/api/users", (req, res) => {
  // ADDING QUERY PARAMS
  const { age } = req.query;
  if (age) {
    const filteredUsers = users.filter((user) => user.age === age);
    if (filteredUsers.length === 0) {
      return res.status(404).json({ message: "No users found with the specified age" });
    }
    return res.status(200).json(filteredUsers);
  }
  res.status(200).json(users);
});

// getting user by id
app.get("/api/users/:id", (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find((u) => u.id === userId);
  if (user) {
    res.status(200).json(user);
  } else {
    res.status(404).json({ message: "User not found" });
  }
});
app.use(express.json()); 

// add user
app.post("/api/users", (req, res) => {
  const { age, name } = req.body;
  if (!age || !name) {
    return res.status(400).json({
      error: 400,
      message: "Age and name are required fields",
    });
  }
  const newUser = {
    id: users.length + 1,
    age,
    name,
  };
  users.push(newUser);
  res.status(201).json({
    message: "User created successfully",
  });
});

// update user
app.put("/api/users/:id", (req, res) => {
  const userId = parseInt(req.params.id);
  const { age, name } = req?.body;
  const userIndex = users.findIndex((u) => u.id === userId);
  if (userIndex === -1) {
    return res.status(404).json({ message: "User not found" });
  }
  if (!age || !name) {
    return res.status(400).json({
      error: 400,
      message: "Age and name are required fields",
    });
  }
  users[userIndex] = { id: userId, age, name };
  res.status(200).json({
    message: "User updated successfully",
  });
});

// patch
app.patch("/api/users/:id", (req, res) => {
  const userID = parseInt(req.params.id);
  const { age, name } = req.body;
  const userIndex = users.findIndex((u) => u.id === userID);
  console.log("userIndex: ", userIndex);
  if (userIndex === -1) {
    return res.status(404).json({ message: "User not found" });
  }
  if (age) {
    users[userIndex].age = age;
  }
  if (name) {
    users[userIndex].name = name;
  }
  res.status(200).json({
    message: "User updated successfully",
  });
});

// delete user
app.delete("/api/users/:id", (req, res) => {
  const userID = parseInt(req.params.id);
  const findIndex = users.findIndex((u) => u.id === userID);
  if (findIndex === -1) {
    return res.status(404).json({ message: "User not found" });
  }
  users.splice(findIndex, 1);
  res.status(200).json({
    message: "User deleted successfully",
  });
});
