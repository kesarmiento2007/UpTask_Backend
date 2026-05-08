import { Table, Model, Column, DataType, PrimaryKey, Default, ForeignKey, BelongsTo } from "sequelize-typescript";
import Task from "./Task";
import User from "./User";

@Table({
    tableName: "note",
    timestamps: true
})

class Note extends Model {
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
    declare content: string

    @ForeignKey(() => User)
    @Column({
        type: DataType.UUID,
        allowNull: false
    })
    declare createdBy: string
    
    @BelongsTo(() => User)
    declare user: User

    @ForeignKey(() => Task)
    @Column({
        type: DataType.UUID,
        allowNull: false
    })
    declare task: string
    
    @BelongsTo(() => Task)
    declare notedTask: Task
}

export default Note;