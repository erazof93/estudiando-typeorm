import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class User {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({type: 'varchar', length: 255})
    name!: string;

    @Column({unique: true, type: 'varchar', length: 255})
    email!: string;

    @Column()
    password!: string;

    @Column({default:true})
    status!: boolean
}
