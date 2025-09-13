import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsNumber,
  IsOptional,
  IsArray,
  IsDateString,
  IsEnum,
  IsObject,
  Min,
  MaxLength,
} from 'class-validator';
import { ProgramStatus } from '../value-objects/program-status.enum';

export class CreateProgramDto {
  @ApiProperty({ description: 'Program title', maxLength: 255 })
  @IsString()
  @MaxLength(255)
  title: string;

  @ApiProperty({ description: 'Program description' })
  @IsString()
  description: string;

  @ApiProperty({ description: 'Program category' })
  @IsString()
  category: string;

  @ApiProperty({ description: 'Program language', example: 'ar' })
  @IsString()
  language: string;

  @ApiProperty({ description: 'Duration in seconds', minimum: 0 })
  @IsNumber()
  @Min(0)
  duration: number;

  @ApiPropertyOptional({ description: 'Publish date' })
  @IsOptional()
  @IsDateString()
  publishDate?: string;

  @ApiPropertyOptional({ enum: ProgramStatus, default: ProgramStatus.DRAFT })
  @IsOptional()
  @IsEnum(ProgramStatus)
  status?: ProgramStatus;

  @ApiPropertyOptional({ description: 'Thumbnail URL' })
  @IsOptional()
  @IsString()
  thumbnailUrl?: string;

  @ApiPropertyOptional({ description: 'Video URL' })
  @IsOptional()
  @IsString()
  videoUrl?: string;

  @ApiPropertyOptional({ description: 'Tags', type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];

  @ApiPropertyOptional({ description: 'Episode number' })
  @IsOptional()
  @IsNumber()
  episodeNumber?: number;

  @ApiPropertyOptional({ description: 'Season number' })
  @IsOptional()
  @IsNumber()
  seasonNumber?: number;

  @ApiPropertyOptional({ description: 'Program metadata' })
  @IsOptional()
  @IsObject()
  metadata?: {
    producer?: string;
    director?: string;
    originalSource?: string;
    importedFrom?: string;
    customFields?: Record<string, any>;
  };
}