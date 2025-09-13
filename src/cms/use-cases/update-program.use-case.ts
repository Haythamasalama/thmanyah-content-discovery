import { Injectable, NotFoundException } from '@nestjs/common';
import { Program } from '../entities/program.entity';
import type { IProgramRepository } from '../interfaces/program.interface';
import { UpdateProgramDto } from '../dto/update-program.dto';
import { ProgramMetadata } from '../value-objects/program-metadata.value-object';

@Injectable()
export class UpdateProgram {
  constructor(private readonly programRepository: IProgramRepository) {}

  async execute(id: string, dto: UpdateProgramDto): Promise<Program> {
    const existingProgram = await this.programRepository.findById(id);

    if (!existingProgram) {
      throw new NotFoundException(`Program with id ${id} not found`);
    }

    const updatedProgram = new Program({
      id: existingProgram.id,
      title: dto.title ?? existingProgram.title,
      description: dto.description ?? existingProgram.description,
      category: dto.category ?? existingProgram.category,
      language: dto.language ?? existingProgram.language,
      duration: dto.duration ?? existingProgram.duration,
      publishDate: dto.publishDate
        ? new Date(dto.publishDate)
        : existingProgram.publishDate,
      status: dto.status ?? existingProgram.status,
      thumbnailUrl: dto.thumbnailUrl ?? existingProgram.thumbnailUrl,
      videoUrl: dto.videoUrl ?? existingProgram.videoUrl,
      tags: dto.tags ?? existingProgram.tags,
      episodeNumber: dto.episodeNumber ?? existingProgram.episodeNumber,
      seasonNumber: dto.seasonNumber ?? existingProgram.seasonNumber,
      viewCount: existingProgram.viewCount,
      metadata: dto.metadata
        ? new ProgramMetadata({
            ...existingProgram.metadata,
            ...dto.metadata,
          })
        : existingProgram.metadata,
    });

    updatedProgram.createdAt = existingProgram.createdAt;
    updatedProgram.update();

    return await this.programRepository.save(updatedProgram);
  }
}
