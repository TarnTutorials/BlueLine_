import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
} from 'typeorm'

@Entity({ name: 'stations' })
export class Station {
    @PrimaryGeneratedColumn()
    id!: number

    //   @Column({ type: 'uuid', unique: true })
    //   @Generated('uuid')
    //   class_id!: string

    @Column({ type: 'varchar' })
    name!: string
}
