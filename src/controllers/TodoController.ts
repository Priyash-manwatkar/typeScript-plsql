import { Request, Response } from "express"
import { AppDataSource } from "../config/database"
import { Todo } from "../models/Todo"

const todoRepository = AppDataSource.getRepository(Todo)

export const TodoController = {
    // Get all todos
    getAllTodos: async (_req: Request, res: Response) => {
        try {
            const todos = await todoRepository.find()
            return res.json(todos)
        } catch (error) {
            return res.status(500).json({ message: "Error fetching todos" })
        }
    },

    // Get single todo
    getTodo: async (req: Request, res: Response) => {
        try {
            const id = parseInt(req.params.id)
            const todo = await todoRepository.findOneBy({ id })
            if (!todo) return res.status(404).json({ message: "Todo not found" })
            return res.json(todo)
        } catch (error) {
            return res.status(500).json({ message: "Error fetching todo" })
        }
    },

    // Create todo
    createTodo: async (req: Request, res: Response) => {
        try {
            const { title, description } = req.body
            const todo = todoRepository.create({ title, description })
            await todoRepository.save(todo)
            return res.status(201).json(todo)
        } catch (error) {
            return res.status(500).json({ message: "Error creating todo" })
        }
    },

    // Update todo
    updateTodo: async (req: Request, res: Response) => {
        try {
            const id = parseInt(req.params.id)
            const todo = await todoRepository.findOneBy({ id })
            if (!todo) return res.status(404).json({ message: "Todo not found" })
            
            todoRepository.merge(todo, req.body)
            const result = await todoRepository.save(todo)
            return res.json(result)
        } catch (error) {
            return res.status(500).json({ message: "Error updating todo" })
        }
    },

    // Delete todo
    deleteTodo: async (req: Request, res: Response) => {
        try {
            const id = parseInt(req.params.id)
            const todo = await todoRepository.findOneBy({ id })
            if (!todo) return res.status(404).json({ message: "Todo not found" })
            
            await todoRepository.remove(todo)
            return res.status(204).send()
        } catch (error) {
            return res.status(500).json({ message: "Error deleting todo" })
        }
    }
}