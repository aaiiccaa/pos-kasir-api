import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, UpdateDateColumn, BaseEntity } from "typeorm";
import { category } from '../../model/table/category'

@Entity('product')
export class product extends BaseEntity {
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
    type: 'int',
    nullable: false,
  })
  price!: number;
  @Column({
    type: 'int',
    nullable: false,
  })
  stock!: number;
  @ManyToOne(() => category, x => x.id, { nullable: false })
  @JoinColumn({ name: 'category_id' })
  otm_category_id!: category;
  @Column({
    name: 'category_id',
    type: 'bigint',
    nullable: false,
  })
  category_id!: number;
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