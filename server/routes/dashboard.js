import { Router } from "express";
import { handleCreateTasks, handleDeleteTask, handleGetTasks, handleUpdateTask } from "../controllers/dashboard.js";

export const dashboardRoute = Router();

dashboardRoute.get('/', handleGetTasks)
dashboardRoute.post('/',  handleCreateTasks);
dashboardRoute.post('/update/:taskId', handleUpdateTask);
dashboardRoute.post('/delete/:taskId', handleDeleteTask);