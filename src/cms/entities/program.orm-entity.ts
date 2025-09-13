import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, Index } from 'typeorm';
import { ProgramStatus } from '../value-objects/program-status.enum';

@Entity('programs')
@Index(['status', 'publishDate'])
@Index(['category'])
@Index(['language'])
export class ProgramOrmEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  @Index()
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'varchar', length: 100 })
  category: string;

  @Column({ type: 'varchar', length: 10 })
  language: string;

  @Column({ type: 'int' })
  duration: number;

  @Column({ type: 'timestamp', nullable: true })
  publishDate: Date;

  @Column({
    type: 'enum',
    enum: ProgramStatus,
    default: ProgramStatus.DRAFT,
  })
  status: ProgramStatus;

  @Column({ type: 'varchar', length: 500, nullable: true })
  thumbnailUrl: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  videoUrl: string;

  @Column({ type: 'simple-array', nullable: true })
  tags: string[];

  @Column({ type: 'int', default: 0 })
  viewCount: number;

  @Column({ type: 'int', nullable: true })
  episodeNumber: number;

  @Column({ type: 'int', nullable: true })
  seasonNumber: number;

  // Metadata fields
  @Column({ type: 'varchar', length: 255, nullable: true })
  producer: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  director: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  originalSource: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  importedFrom: string;

  @Column({ type: 'timestamp', nullable: true })
  importedAt: Date;

  @Column({ type: 'jsonb', nullable: true })
  customFields: Record<string, any>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}