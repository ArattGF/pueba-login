import { Entity, Column,  PrimaryGeneratedColumn } from "typeorm";

@Entity({name: 'users'})
export class User{
  @PrimaryGeneratedColumn()
  id: number;

  @Column("varchar", { length: 50 ,unique: true})
  username: string;
  
  @Column("varchar", { length: 100 ,unique: true})
  email: string;
  
  @Column("varchar", { length: 255 })
  password: string;

  @Column({type: 'timestamp', default: () => 'CURRENT_TIMESTAMP'})
  createdAt: Date;

}