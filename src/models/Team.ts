import { Table, Model, Column, DataType, PrimaryKey, Default, ForeignKey, BelongsTo } from "sequelize-typescript";
import Project from "./Project";
import User from "./User";

@Table({
    tableName: "team",
    timestamps: true
})

class Team extends Model {
    @PrimaryKey
    @Default(DataType.UUIDV4)
    @Column({
        type: DataType.UUID
    })
    declare id: string

    @ForeignKey(() => Project)
    @Column({
        type: DataType.UUID,
        allowNull: false
    })
    declare projectId: string

    @BelongsTo(() => Project)
    declare project: Project

    @ForeignKey(() => User)
    @Column({
        type: DataType.UUID,
        allowNull: false
    })
    declare userId: string
    
    @BelongsTo(() => User)
    declare user: User
}

export default Team;