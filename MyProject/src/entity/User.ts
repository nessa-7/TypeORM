import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"

@Entity("user")
export class User {

    @PrimaryGeneratedColumn()
    id: number

    @Column({length: 100})
    firstName: string

    @Column({unique: true})
    email: string

    @Column()
    password: string

    @Column({default: true})
    estado: boolean

}
