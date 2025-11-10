"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TodoController = void 0;
const database_1 = require("../config/database");
const Todo_1 = require("../models/Todo");
const todoRepository = database_1.AppDataSource.getRepository(Todo_1.Todo);
exports.TodoController = {
    // Get all todos
    getAllTodos: (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const todos = yield todoRepository.find();
            return res.json(todos);
        }
        catch (error) {
            return res.status(500).json({ message: "Error fetching todos" });
        }
    }),
    // Get single todo
    getTodo: (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const id = parseInt(req.params.id);
            const todo = yield todoRepository.findOneBy({ id });
            if (!todo)
                return res.status(404).json({ message: "Todo not found" });
            return res.json(todo);
        }
        catch (error) {
            return res.status(500).json({ message: "Error fetching todo" });
        }
    }),
    // Create todo
    createTodo: (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const { title, description } = req.body;
            const todo = todoRepository.create({ title, description });
            yield todoRepository.save(todo);
            return res.status(201).json(todo);
        }
        catch (error) {
            return res.status(500).json({ message: "Error creating todo" });
        }
    }),
    // Update todo
    updateTodo: (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const id = parseInt(req.params.id);
            const todo = yield todoRepository.findOneBy({ id });
            if (!todo)
                return res.status(404).json({ message: "Todo not found" });
            todoRepository.merge(todo, req.body);
            const result = yield todoRepository.save(todo);
            return res.json(result);
        }
        catch (error) {
            return res.status(500).json({ message: "Error updating todo" });
        }
    }),
    // Delete todo
    deleteTodo: (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const id = parseInt(req.params.id);
            const todo = yield todoRepository.findOneBy({ id });
            if (!todo)
                return res.status(404).json({ message: "Todo not found" });
            yield todoRepository.remove(todo);
            return res.status(204).send();
        }
        catch (error) {
            return res.status(500).json({ message: "Error deleting todo" });
        }
    })
};
