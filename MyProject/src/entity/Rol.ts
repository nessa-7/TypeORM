import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"

@Entity("rol")
export class Rol {

    @PrimaryGeneratedColumn()
    id: number

    @Column({length: 50})
    nombreRol: string

    @Column({nullable: true})
    descripcion: string

}