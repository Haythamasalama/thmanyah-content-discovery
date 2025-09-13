import { Injectable } from '@nestjs/common';
import { Program } from '../entities/program.entity';
import type { IProgramRepository } from '../interfaces/program.interface';
import { CreateProgramDto } from '../dto/create-program.dto';
import { ProgramMetadata } from '../value-objects/program-metadata.value-object';

@Injectable()
export class CreateProgram {
  constructor(private readonly programRepository: IProgramRepository) {}

  async execute(dto: CreateProgramDto): Promise<Program> {
    const program = new Program({
      title: dto.title,
      description: dto.description,
      category: dto.category,
      language: dto.language,
      duration: dto.duration,
      publishDate: dto.publishDate ? new Date(dto.publishDate) : undefined,
      status: dto.status,
      thumbnailUrl: dto.thumbnailUrl,
      videoUrl: dto.videoUrl,
      tags: dto.tags,
      episodeNumber: dto.episodeNumber,
      seasonNumber: dto.seasonNumber,
      metadata: dto.metadata
        ? new ProgramMetadata(dto.metadata)
        : new ProgramMetadata({}),
    });

    return await this.programRepository.save(program);
  }
}