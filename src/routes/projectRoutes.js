"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const express_validator_1 = require("express-validator");
const validation_1 = require("../middleware/validation");
const ProjectController_1 = require("../controllers/ProjectController");
const TaskController_1 = require("../controllers/TaskController");
const project_1 = require("../middleware/project");
const task_1 = require("../middleware/task");
const auth_1 = require("../middleware/auth");
const TeamController_1 = require("../controllers/TeamController");
const NoteController_1 = require("../controllers/NoteController");
const router = (0, express_1.Router)();
router.use(auth_1.authenticate);
router.post("/", (0, express_validator_1.body)("projectName")
    .notEmpty().withMessage("El nombre del Proyecto es Obligatorio"), (0, express_validator_1.body)("clientName")
    .notEmpty().withMessage("El nombre del Cliente es Obligatorio"), (0, express_validator_1.body)("description")
    .notEmpty().withMessage("La Descripcion del Proyecto es Obligatorio"), validation_1.handleInputErrors, ProjectController_1.ProjectController.createProject);
router.get("/", ProjectController_1.ProjectController.getAllProjects);
router.get("/:id", (0, express_validator_1.param)("id").isString().withMessage("El ID del Proyecto debe ser un String"), validation_1.handleInputErrors, ProjectController_1.ProjectController.getProjectById);
/** Routes for tasks */
router.param("projectId", project_1.projectExists);
router.put("/:projectId", (0, express_validator_1.param)("projectId").isString().withMessage("El ID del Proyecto debe ser un String"), (0, express_validator_1.body)("projectName")
    .notEmpty().withMessage("El nombre del Proyecto es Obligatorio"), (0, express_validator_1.body)("clientName")
    .notEmpty().withMessage("El nombre del Cliente es Obligatorio"), (0, express_validator_1.body)("description")
    .notEmpty().withMessage("La Descripcion del Proyecto es Obligatorio"), validation_1.handleInputErrors, task_1.hasAuthorization, ProjectController_1.ProjectController.updateProject);
router.delete("/:projectId", (0, express_validator_1.param)("projectId").isString().withMessage("El ID del Proyecto debe ser un String"), validation_1.handleInputErrors, task_1.hasAuthorization, ProjectController_1.ProjectController.deleteProject);
router.post("/:projectId/tasks", task_1.hasAuthorization, (0, express_validator_1.body)("name")
    .notEmpty().withMessage("El nombre de la Tarea es Obligatorio"), (0, express_validator_1.body)("description")
    .notEmpty().withMessage("La Descripcion de la Tarea es Obligatorio"), validation_1.handleInputErrors, TaskController_1.TaskController.createTask);
router.get("/:projectId/tasks", TaskController_1.TaskController.getProjectTasks);
router.param("taskId", task_1.taskExists);
router.param("taskId", task_1.taskBeLongsToProject);
router.get("/:projectId/tasks/:taskId", (0, express_validator_1.param)("taskId").isString().withMessage("El ID del Proyecto debe ser un String"), validation_1.handleInputErrors, TaskController_1.TaskController.getTaskById);
router.put("/:projectId/tasks/:taskId", task_1.hasAuthorization, (0, express_validator_1.param)("taskId").isString().withMessage("El ID del Proyecto debe ser un String"), (0, express_validator_1.body)("name")
    .notEmpty().withMessage("El nombre de la Tarea es Obligatorio"), (0, express_validator_1.body)("description")
    .notEmpty().withMessage("La Descripcion de la Tarea es Obligatorio"), validation_1.handleInputErrors, TaskController_1.TaskController.updateTask);
router.delete("/:projectId/tasks/:taskId", task_1.hasAuthorization, (0, express_validator_1.param)("taskId").isString().withMessage("El ID del Proyecto debe ser un String"), validation_1.handleInputErrors, TaskController_1.TaskController.deleteTask);
router.put("/:projectId/tasks/:taskId/status", (0, express_validator_1.param)("taskId").isString().withMessage("El ID del Proyecto debe ser un String"), (0, express_validator_1.body)("status")
    .notEmpty().withMessage("El estado es Obligatorio"), validation_1.handleInputErrors, TaskController_1.TaskController.updateStatus);
/** Routes for team */
router.post("/:projectId/team/find", (0, express_validator_1.body)("email")
    .isEmail().toLowerCase().withMessage("E-mail no valido"), validation_1.handleInputErrors, TeamController_1.TeamMemberController.findMemberByEmail);
router.get("/:projectId/team", TeamController_1.TeamMemberController.getProjectTeam);
router.post("/:projectId/team", (0, express_validator_1.body)("id")
    .isUUID().withMessage("ID No valido"), validation_1.handleInputErrors, TeamController_1.TeamMemberController.addMemberById);
router.delete("/:projectId/team/:userId", (0, express_validator_1.param)("userId")
    .isUUID().withMessage("ID No valido"), validation_1.handleInputErrors, TeamController_1.TeamMemberController.removeMemberById);
/** Routes for Notes */
router.post("/:projectId/tasks/:taskId/notes", (0, express_validator_1.body)("content")
    .notEmpty().withMessage("El Contenido de la nota es obligatorio"), validation_1.handleInputErrors, NoteController_1.NoteController.createNote);
router.delete("/:projectId/tasks/:taskId/notes/:noteId", (0, express_validator_1.param)("noteId")
    .isUUID().withMessage("ID No Valido"), validation_1.handleInputErrors, NoteController_1.NoteController.deleteNote);
exports.default = router;
