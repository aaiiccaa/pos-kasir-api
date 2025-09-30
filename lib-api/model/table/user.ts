import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, UpdateDateColumn, BaseEntity } from "typeorm";

@Entity('user')
export class user extends BaseEntity {
  @Column({
    type: 'bigint',
    nullable: false,
  })
  @PrimaryGeneratedColumn('increment')
  id!: number;
  @Column({
    type: 'varchar',
    nullable: false,
  })
  username!: string;
  @Column({
    type: 'varchar',
    nullable: false,
  })
  password!: string;
  @Column({
    type: 'varchar',
    nullable: false,
  })
  email!: string;
  @Column({
    type: 'boolean',
    nullable: false,
    default: true,
  })
  is_active!: boolean;
  @Column({
    type: 'timestamp',
    nullable: false,
  })
  created_at!: Date;
}