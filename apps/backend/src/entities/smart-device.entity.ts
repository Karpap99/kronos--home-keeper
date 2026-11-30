import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { UserEntity } from './user.entity.js';

@Entity('smart_devices')
export class SmartDeviceEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  room: string;

  @Column({
    type: 'enum',
    enum: ['light', 'thermostat', 'lock', 'sensor'],
  })
  type: 'light' | 'thermostat' | 'lock' | 'sensor';

  @Column({ name: 'is_on', default: false })
  isOn: boolean;

  @Column({ name: 'status_text', type: 'text', default: '' })
  statusText: string;

  @ManyToOne(() => UserEntity, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: UserEntity;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
