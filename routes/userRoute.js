import express from "express"

import {
showUsers,
addUserForm,
addUser,
deleteUser,
editUserForm,
saveUser
} from "../controllers/userController.js"

const router = express.Router()

router.get("/", showUsers)

router.get("/add", addUserForm)

router.post("/add", addUser)

router.get("/delete/:id", deleteUser)

router.get("/edit/:id", editUserForm)

router.post("/edit/:id", saveUser)

export default router