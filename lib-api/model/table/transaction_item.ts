import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, UpdateDateColumn, BaseEntity } from "typeorm";
import { transaction } from '../../model/table/transaction'
import { product } from '../../model/table/product'

@Entity('transaction_item')
export class transaction_item extends BaseEntity {
  @Column({
    type: 'bigint',
    nullable: false,
  })
  @PrimaryGeneratedColumn('increment')
  id!: number;
  @ManyToOne(() => transaction, x => x.id, { nullable: false })
  @JoinColumn({ name: 'transaction_id' })
  otm_transaction_id!: transaction;
  @Column({
    name: 'transaction_id',
    type: 'bigint',
    nullable: false,
  })
  transaction_id!: number;
  @ManyToOne(() => product, x => x.id, { nullable: false })
  @JoinColumn({ name: 'product_id' })
  otm_product_id!: product;
  @Column({
    name: 'product_id',
    type: 'bigint',
    nullable: false,
  })
  product_id!: number;
  @Column({
    type: 'int',
    nullable: false,
  })
  qty!: number;
  @Column({
    type: 'int',
    nullable: false,
  })
  price!: number;
  @Column({
    type: 'int',
    nullable: false,
  })
  total!: number;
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