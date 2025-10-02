import { ObjectType, Field, Int, Float } from '@nestjs/graphql';
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType()
@Entity()
export class Product {
    @Field(()=>Int)
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column()
  name: string;

  @Field({nullable: true})
  @Column({ nullable: true })
  description?: string;

    @Field(()=> Float)
  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  price: number;

  @Field()
  @Column({ default: true })
  isActive: boolean;
}
