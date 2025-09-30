import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, UpdateDateColumn, BaseEntity } from "typeorm";

@Entity('category')
export class category extends BaseEntity {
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
  name!: string;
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