import { Table, Model, Column, DataType, PrimaryKey, Default, HasMany, ForeignKey, BelongsTo, BelongsToMany } from "sequelize-typescript";
import Task from "./Task";
import User from "./User";
import Team from "./Team";

@Table({
    tableName: "project",
    timestamps: true
})

class Project extends Model {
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
    declare projectName: string

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare clientName: string

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare description: string

    @ForeignKey(() => User)
    @Column({
        type: DataType.UUID,
        allowNull: false
    })
    declare userId: string
    
    @BelongsTo(() => User)
    declare manager: User

    @HasMany(() => Task, {
        onDelete: "CASCADE"
    })
    declare tasks: Task[]

    @BelongsToMany(() => User, {
        through: () => Team,
        onDelete: 'CASCADE'
    })
    declare team: User[]
}

export default Project;