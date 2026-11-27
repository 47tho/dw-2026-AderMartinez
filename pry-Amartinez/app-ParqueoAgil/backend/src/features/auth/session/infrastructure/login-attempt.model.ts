import { Column, DataType, Model, Table } from 'sequelize-typescript';

@Table({ tableName: 'login_attempts', indexes: [{ fields: ['updatedAt'] }] })
export class LoginAttemptModel extends Model {
  @Column({ type: DataType.STRING(72), primaryKey: true })
  declare key: string;

  @Column({ type: DataType.INTEGER, allowNull: false, defaultValue: 0 })
  declare failures: number;

  @Column({ type: DataType.DATE(3), allowNull: true })
  declare lockedUntil: Date | null;
}
