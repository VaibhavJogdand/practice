import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  email: string;

  @Column()
  gender: string;

  @Column()
  active: boolean;

  @Column({ select: false, nullable: true })
  password: string;
}
