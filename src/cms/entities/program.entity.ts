import { BaseEntity } from '../../shared/entities/base.entity';
import { ProgramMetadata } from '../value-objects/program-metadata.value-object';
import { ProgramStatus } from '../value-objects/program-status.enum';

export class Program extends BaseEntity {
  title: string;
  description: string;
  category: string;
  language: string;
  duration: number; // in seconds
  publishDate?: Date;
  status: ProgramStatus;
  metadata: ProgramMetadata;
  thumbnailUrl?: string;
  videoUrl?: string;
  tags: string[];
  viewCount: number;
  episodeNumber?: number;
  seasonNumber?: number;

  constructor(params: {
    id?: string;
    title: string;
    description: string;
    category: string;
    language: string;
    duration: number;
    publishDate?: Date;
    status?: ProgramStatus;
    metadata?: ProgramMetadata;
    thumbnailUrl?: string;
    videoUrl?: string;
    tags?: string[];
    viewCount?: number;
    episodeNumber?: number;
    seasonNumber?: number;
  }) {
    super(params.id);
    this.title = params.title;
    this.description = params.description;
    this.category = params.category;
    this.language = params.language;
    this.duration = params.duration;
    this.publishDate = params.publishDate;
    this.status = params.status || ProgramStatus.DRAFT;
    this.metadata = params.metadata || new ProgramMetadata({});
    this.thumbnailUrl = params.thumbnailUrl;
    this.videoUrl = params.videoUrl;
    this.tags = params.tags || [];
    this.viewCount = params.viewCount || 0;
    this.episodeNumber = params.episodeNumber;
    this.seasonNumber = params.seasonNumber;
  }

  publish(): void {
    if (this.status !== ProgramStatus.DRAFT) {
      throw new Error('Only draft programs can be published');
    }
    this.status = ProgramStatus.PUBLISHED;
    this.publishDate = new Date();
    this.update();
  }

  archive(): void {
    if (this.status !== ProgramStatus.PUBLISHED) {
      throw new Error('Only published programs can be archived');
    }
    this.status = ProgramStatus.ARCHIVED;
    this.update();
  }

  updateMetadata(metadata: Partial<ProgramMetadata>): void {
    this.metadata = new ProgramMetadata({
      ...this.metadata,
      ...metadata,
    });
    this.update();
  }

  incrementViewCount(): void {
    this.viewCount++;
    this.update();
  }

  isPublished(): boolean {
    return this.status === ProgramStatus.PUBLISHED;
  }
}