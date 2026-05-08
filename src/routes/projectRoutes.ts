import { Router } from "express";
import { body, param } from "express-validator";
import { handleInputErrors } from "../middleware/validation";
import { ProjectController } from "../controllers/ProjectController";
import { TaskController } from "../controllers/TaskController";
import { projectExists } from "../middleware/project";
import { taskExists, taskBeLongsToProject, hasAuthorization } from "../middleware/task";
import { authenticate } from "../middleware/auth";
import { TeamMemberController } from "../controllers/TeamController";
import { NoteController } from "../controllers/NoteController";

const router = Router();

router.use(authenticate);

router.post("/", 
    body("projectName")
        .notEmpty().withMessage("El nombre del Proyecto es Obligatorio"),
    body("clientName")
        .notEmpty().withMessage("El nombre del Cliente es Obligatorio"),
    body("description")
        .notEmpty().withMessage("La Descripcion del Proyecto es Obligatorio"),
    handleInputErrors,

    ProjectController.createProject
);

router.get("/", ProjectController.getAllProjects);

router.get("/:id", 
    param("id").isString().withMessage("El ID del Proyecto debe ser un String"),
    handleInputErrors,

    ProjectController.getProjectById
);

/** Routes for tasks */
router.param("projectId", projectExists);

router.put("/:projectId", 
    param("projectId").isString().withMessage("El ID del Proyecto debe ser un String"),
    body("projectName")
        .notEmpty().withMessage("El nombre del Proyecto es Obligatorio"),
    body("clientName")
        .notEmpty().withMessage("El nombre del Cliente es Obligatorio"),
    body("description")
        .notEmpty().withMessage("La Descripcion del Proyecto es Obligatorio"),
    handleInputErrors,

    hasAuthorization,

    ProjectController.updateProject
);

router.delete("/:projectId", 
    param("projectId").isString().withMessage("El ID del Proyecto debe ser un String"),
    handleInputErrors,

    hasAuthorization,

    ProjectController.deleteProject
);

router.post("/:projectId/tasks", 
    hasAuthorization,

    body("name")
        .notEmpty().withMessage("El nombre de la Tarea es Obligatorio"),
    body("description")
        .notEmpty().withMessage("La Descripcion de la Tarea es Obligatorio"),
    handleInputErrors,

    TaskController.createTask
);

router.get("/:projectId/tasks",
    TaskController.getProjectTasks
);

router.param("taskId", taskExists);
router.param("taskId", taskBeLongsToProject);

router.get("/:projectId/tasks/:taskId",

    param("taskId").isString().withMessage("El ID del Proyecto debe ser un String"),
    handleInputErrors,

    TaskController.getTaskById
);

router.put("/:projectId/tasks/:taskId",
    hasAuthorization,

    param("taskId").isString().withMessage("El ID del Proyecto debe ser un String"),
    body("name")
        .notEmpty().withMessage("El nombre de la Tarea es Obligatorio"),
    body("description")
        .notEmpty().withMessage("La Descripcion de la Tarea es Obligatorio"),
    handleInputErrors,

    TaskController.updateTask
);

router.delete("/:projectId/tasks/:taskId",
    hasAuthorization,

    param("taskId").isString().withMessage("El ID del Proyecto debe ser un String"),
    handleInputErrors,

    TaskController.deleteTask
);

router.put("/:projectId/tasks/:taskId/status", 
    param("taskId").isString().withMessage("El ID del Proyecto debe ser un String"),
    body("status")
        .notEmpty().withMessage("El estado es Obligatorio"),
    handleInputErrors,

    TaskController.updateStatus
);

/** Routes for team */
router.post("/:projectId/team/find",
    body("email")
        .isEmail().toLowerCase().withMessage("E-mail no valido"),
    handleInputErrors,

    TeamMemberController.findMemberByEmail
);

router.get("/:projectId/team", TeamMemberController.getProjectTeam);

router.post("/:projectId/team", 
    body("id")
        .isUUID().withMessage("ID No valido"),
    handleInputErrors,

    TeamMemberController.addMemberById
);

router.delete("/:projectId/team/:userId", 
    param("userId")
        .isUUID().withMessage("ID No valido"),
    handleInputErrors,

    TeamMemberController.removeMemberById
);

/** Routes for Notes */
router.post("/:projectId/tasks/:taskId/notes", 
    body("content")
        .notEmpty().withMessage("El Contenido de la nota es obligatorio"),
    handleInputErrors,

    NoteController.createNote
);

router.delete("/:projectId/tasks/:taskId/notes/:noteId", 
    param("noteId")
        .isUUID().withMessage("ID No Valido"),
    handleInputErrors,

    NoteController.deleteNote
);

export default router;