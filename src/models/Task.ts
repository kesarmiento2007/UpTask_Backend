import { Table, Model, Column, DataType, PrimaryKey, Default, ForeignKey, BelongsTo, HasMany } from "sequelize-typescript";
import Project from "./Project";
import User from "./User";
import Note from "./Note";

const taskStatus = {
    PENDING: "pending",
    ON_HOLD: "onHold",
    IN_PROGRESS: "inProgress",
    UNDER_REVIEW: "underReview",
    COMPLETED: "completed"
} as const;

@Table({
    tableName: "task",
    timestamps: true
})

class Task extends Model {
    @PrimaryKey
    @Default(DataType.UUIDV4)
    @Column({
        type: DataType.UUID
    })
    declare id: string

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare name: string

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare description: string

    @ForeignKey(() => Project)
    @Column({
        type: DataType.UUID,
        allowNull: false
    })
    declare projectId: string

    @BelongsTo(() => Project)
    declare project: Project

    @Default(taskStatus.PENDING)
    @Column({
        type: DataType.ENUM(...Object.values(taskStatus)),
        allowNull: false
    })
    declare status: string

    @Default(null)
    @ForeignKey(() => User)
    @Column({
        type: DataType.UUID
    })
    declare completeBy: string

    @BelongsTo(() => User)
    declare completedByUser: User

    @HasMany(() => Note, {
        onDelete: "CASCADE"
    })
    declare notes: Note[]
}

export default Task;