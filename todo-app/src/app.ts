import express, { Application, NextFunction, Request, Response } from 'express';
import { todosRouter } from './app/todos/todos.routes';

const app: Application = express()
app.use(express.json());

const userRouter = express.Router();

app.use('/todos', todosRouter);
app.use('/users', userRouter);

app.get('/',(req: Request, res: Response, next: NextFunction) => {
  console.log({
    url: req.url,
    method: req.method,
    headers: req.headers
  });
  next();
  //custom middleware 
},
    async(req: Request, res: Response, next: NextFunction) => {
        try{
            res.send('Welcome to ToDos App!!')
        }catch(error){
            next(error);
        }
})

app.get('/error',async(req: Request, res: Response, next: NextFunction) => {
      try {
        res.send("welcome to error ar duniya")
      } catch (error) {
        next(error);
      }
})

app.use((req, res, next) => {
    res.status(404).json({message: "Route not found"});
});

app.use((error: any, req: Request, res: Response, next: NextFunction) => {
    if(error) {
        console.error("Global error handler", error);
        res.status(500).json({message:"something went wrong", error});
    }
})

export default app;
