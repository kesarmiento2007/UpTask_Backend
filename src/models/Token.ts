import { Table, Model, Column, DataType, PrimaryKey, Default, ForeignKey, BelongsTo } from "sequelize-typescript";
import User from "./User";

@Table({
    tableName: "token"
})

class Token extends Model {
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
    declare token: string

    @ForeignKey(() => User)
    @Column({
        type: DataType.UUID,
        allowNull: false
    })
    declare userId: string;

    @BelongsTo(() => User)
    declare user: User

    @Default(() => new Date(Date.now() + 10 * 60 * 1000))
    @Column({
        type: DataType.DATE
    })
    declare expiredAt: Date

    get isExpired(): boolean {
        return new Date() > this.expiredAt;
    }
}

export default Token;