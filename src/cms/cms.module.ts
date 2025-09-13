import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProgramOrmEntity } from './entities/program.orm-entity';
import { ProgramRepository } from './services/program.repository';
import { ProgramController } from './presentation/controllers/program.controller';
import { CreateProgram } from './use-cases/create-program.use-case';
import { UpdateProgram } from './use-cases/update-program.use-case';
import { GetPrograms } from './use-cases/get-programs.use-case';
import { PublishProgram } from './use-cases/publish-program.use-case';

@Module({
  imports: [TypeOrmModule.forFeature([ProgramOrmEntity])],
  controllers: [ProgramController],
  providers: [
    // Repositories
    {
      provide: 'IProgramRepository',
      useClass: ProgramRepository,
    },
    // Actions
    {
      provide: CreateProgram,
      useFactory: (repo) => new CreateProgram(repo),
      inject: ['IProgramRepository'],
    },
    {
      provide: UpdateProgram,
      useFactory: (repo) => new UpdateProgram(repo),
      inject: ['IProgramRepository'],
    },
    {
      provide: GetPrograms,
      useFactory: (repo) => new GetPrograms(repo),
      inject: ['IProgramRepository'],
    },
    {
      provide: PublishProgram,
      useFactory: (repo) => new PublishProgram(repo),
      inject: ['IProgramRepository'],
    },
  ],
  exports: ['IProgramRepository', GetPrograms],
})
export class CmsModule {}