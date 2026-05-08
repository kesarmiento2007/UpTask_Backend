import { Table, Model, Column, DataType, PrimaryKey, Default, Unique, HasMany, BelongsToMany } from "sequelize-typescript";
import Token from "./Token";
import Project from "./Project";
import Team from "./Team";

@Table({
    tableName: "user",
    timestamps: true
})

class User extends Model {
    @PrimaryKey
    @Default(DataType.UUIDV4)
    @Column({
        type: DataType.UUID
    })
    declare id: string

    @Unique
    @Column({
        type: DataType.STRING,
        allowNull: false,
        validate: {
            isEmail: true
        },
        set(value: string) {
            this.setDataValue('email', value.toLowerCase());
        }
    })
    declare email: string

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare password: string

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare name: string

    @Default(false)
    @Column({
        type: DataType.BOOLEAN,
        allowNull: false
    })
    declare confirmed: boolean

    @HasMany(() => Token, {
        onDelete: "CASCADE"
    })
    declare tokens: Token[]

    @HasMany(() => Project, {
        onDelete: "CASCADE"
    })
    declare projects: Project[]

    @BelongsToMany(() => Project, {
        through: () => Team,
    })
    declare collaborations: Project[]
}

export default User;