import { ApiProperty } from '@nestjs/swagger';
import { ProgramStatus } from '../value-objects/program-status.enum';

export class ProgramMetadataDto {
  @ApiProperty({ required: false })
  producer?: string;

  @ApiProperty({ required: false })
  director?: string;

  @ApiProperty({ type: [String], required: false })

  @ApiProperty({ required: false })
  originalSource?: string;

  @ApiProperty({ required: false })
  importedFrom?: string;

  @ApiProperty({ required: false })
  importedAt?: Date;

  @ApiProperty({ type: Object, required: false })
  customFields?: Record<string, any>;
}

export class ProgramResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  title: string;

  @ApiProperty()
  description: string;

  @ApiProperty()
  category: string;

  @ApiProperty()
  language: string;

  @ApiProperty()
  duration: number;

  @ApiProperty({ required: false })
  publishDate?: Date;

  @ApiProperty({ enum: ProgramStatus })
  status: ProgramStatus;

  @ApiProperty({ required: false })
  thumbnailUrl?: string;

  @ApiProperty({ required: false })
  videoUrl?: string;

  @ApiProperty({ type: [String] })
  tags: string[];

  @ApiProperty()
  viewCount: number;

  @ApiProperty({ required: false })
  episodeNumber?: number;

  @ApiProperty({ required: false })
  seasonNumber?: number;

  @ApiProperty({ type: ProgramMetadataDto })
  metadata: ProgramMetadataDto;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}