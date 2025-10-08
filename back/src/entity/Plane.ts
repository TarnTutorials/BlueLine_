import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
} from 'typeorm'
import { Station } from './Station'

@Entity({ name: 'planes' })
export class Plane {
    @PrimaryGeneratedColumn()
    id!: number

    //   @Column({ type: 'uuid', unique: true })
    //   @Generated('uuid')
    //   class_id!: string

    @Column({ type: 'varchar' })
    name!: string

    @Column({ type: 'varchar' })
    level!: string

    @Column({ type: 'text', default: null, nullable: true })
    coordinates?: string

    @Column({ type: 'varchar', default: null, nullable: true })
    background?: string | null

    @ManyToOne(() => Station)
    station!: Station
}
