import express, { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';

export const todosRouter = express.Router();

const filePath = path.join(__dirname, '../../../../db/todo.json');

todosRouter.get('/',(req: Request, res: Response) =>{
    const data = fs.readFileSync(filePath, { encoding: 'utf-8' })
    console.log("From todos Routr");
    res.json({
        message: "From Todos Router",
        data
    })
})

todosRouter.post("/create-todo", (req: Request, res: Response) => {
  const {title, body} = req.body
  console.log(title, body);
  res.send('Todo created successfully!');
})

todosRouter.get("/:title",(req: Request, res: Response) => {
  const {title, body} = req.body
  console.log(title, body);
  res.send('Todo get successfully!');
})

