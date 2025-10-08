import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    ManyToMany,
    JoinTable,
} from 'typeorm'
import { Station } from './Station'
import { Plane } from './Plane'

export enum NodeTypeEnum {
    stairs = 'stairs',
    elevator = 'elevator',
    stair_lift = 'stair lift',
    intersection = 'intersection',
    escalator = 'escalator',
    exit = 'exit',
}

@Entity({ name: 'nodes' })
export class Node {
    @PrimaryGeneratedColumn()
    id!: number

    //   @Column({ type: 'uuid', unique: true })
    //   @Generated('uuid')
    //   class_id!: string

    @Column({ type: 'varchar' })
    name!: string

    @Column({ type: 'varchar' })
    x!: string

    @Column({ type: 'varchar' })
    y!: string

    @Column({ type: 'enum', enum: NodeTypeEnum, nullable: true })
    type?: NodeTypeEnum

    @ManyToMany(() => Node)
    @JoinTable()
    neighbors!: Node[]

    @ManyToOne(() => Plane)
    plane!: Plane

    @ManyToOne(() => Station)
    station!: Station
}
