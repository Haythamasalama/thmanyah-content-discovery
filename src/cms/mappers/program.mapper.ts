import { Program } from '../entities/program.entity';
import { ProgramOrmEntity } from '../entities/program.orm-entity';
import { ProgramMetadata } from '../value-objects/program-metadata.value-object';

export class ProgramMapper {
  static toDomain(ormEntity: ProgramOrmEntity | null): Program | null {
    if (!ormEntity) return null;

    const program = new Program({
      id: ormEntity.id,
      title: ormEntity.title,
      description: ormEntity.description,
      category: ormEntity.category,
      language: ormEntity.language,
      duration: ormEntity.duration,
      publishDate: ormEntity.publishDate,
      status: ormEntity.status,
      thumbnailUrl: ormEntity.thumbnailUrl,
      videoUrl: ormEntity.videoUrl,
      tags: ormEntity.tags || [],
      viewCount: ormEntity.viewCount,
      episodeNumber: ormEntity.episodeNumber,
      seasonNumber: ormEntity.seasonNumber,
      metadata: new ProgramMetadata({
        producer: ormEntity.producer,
        director: ormEntity.director,
        originalSource: ormEntity.originalSource,
        importedFrom: ormEntity.importedFrom,
        importedAt: ormEntity.importedAt,
        customFields: ormEntity.customFields || {},
      }),
    });

    program.createdAt = ormEntity.createdAt;
    program.updatedAt = ormEntity.updatedAt;
    program.deletedAt = ormEntity.deletedAt;

    return program;
  }

  static toPersistence(program: Program): Partial<ProgramOrmEntity> {
    return {
      id: program.id,
      title: program.title,
      description: program.description,
      category: program.category,
      language: program.language,
      duration: program.duration,
      publishDate: program.publishDate,
      status: program.status,
      thumbnailUrl: program.thumbnailUrl,
      videoUrl: program.videoUrl,
      tags: program.tags,
      viewCount: program.viewCount,
      episodeNumber: program.episodeNumber,
      seasonNumber: program.seasonNumber,
      producer: program.metadata?.producer,
      director: program.metadata?.director,
      originalSource: program.metadata?.originalSource,
      importedFrom: program.metadata?.importedFrom,
      importedAt: program.metadata?.importedAt,
      customFields: program.metadata?.customFields,
      createdAt: program.createdAt,
      updatedAt: program.updatedAt,
      deletedAt: program.deletedAt,
    };
  }
}