import { Router } from "express";

import { users } from "../data/users.js";

const userRouter = Router();

userRouter.get('/',async (req, res) => {
    res.send({
        users: users
    })
});

export default userRouter;