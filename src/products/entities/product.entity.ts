import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Product {
        @PrimaryGeneratedColumn('uuid')
        id!: string;
    
        @Column({type: 'varchar', length: 255})
        producto!: string;
    
        @Column()
        stock!: number;

}
