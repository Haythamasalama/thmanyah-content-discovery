import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiQuery,
  ApiParam,
} from '@nestjs/swagger';
import { CreateProgramDto } from '../../dto/create-program.dto';
import { UpdateProgramDto } from '../../dto/update-program.dto';
import { ProgramResponseDto } from '../../dto/program-response.dto';
import { CreateProgram } from '../../use-cases/create-program.use-case';
import { UpdateProgram } from '../../use-cases/update-program.use-case';
import { GetPrograms } from '../../use-cases/get-programs.use-case';
import { PublishProgram } from '../../use-cases/publish-program.use-case';
import { Program } from '../../entities/program.entity';

@ApiTags('CMS - Programs')
@Controller('cms/programs')
export class ProgramController {
  constructor(
    private readonly createProgram: CreateProgram,
    private readonly updateProgram: UpdateProgram,
    private readonly getPrograms: GetPrograms,
    private readonly publishProgram: PublishProgram,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new program' })
  @ApiResponse({
    status: 201,
    description: 'Program created successfully',
    type: ProgramResponseDto,
  })
  async create(@Body() dto: CreateProgramDto): Promise<ProgramResponseDto> {
    const program = await this.createProgram.execute(dto);
    return this.mapToResponse(program);
  }

  @Get()
  @ApiOperation({ summary: 'Get all programs with pagination and filters' })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'offset', required: false, type: Number })
  @ApiQuery({ name: 'status', required: false, type: String })
  @ApiQuery({ name: 'category', required: false, type: String })
  @ApiResponse({
    status: 200,
    description: 'List of programs',
  })
  async findAll(
    @Query('limit') limit?: number,
    @Query('offset') offset?: number,
    @Query('status') status?: string,
    @Query('category') category?: string,
  ): Promise<{ items: ProgramResponseDto[]; total: number }> {
    const result = await this.getPrograms.execute({
      limit,
      offset,
      status,
      category,
    });

    return {
      items: result.items.map(this.mapToResponse),
      total: result.total,
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a program by ID' })
  @ApiParam({ name: 'id', type: String })
  @ApiResponse({
    status: 200,
    description: 'Program details',
    type: ProgramResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Program not found' })
  async findOne(@Param('id') id: string): Promise<ProgramResponseDto> {
    const program = await this.getPrograms.getById(id);
    if (!program) {
      throw new Error('Program not found');
    }
    return this.mapToResponse(program);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a program' })
  @ApiParam({ name: 'id', type: String })
  @ApiResponse({
    status: 200,
    description: 'Program updated successfully',
    type: ProgramResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Program not found' })
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateProgramDto,
  ): Promise<ProgramResponseDto> {
    const program = await this.updateProgram.execute(id, dto);
    return this.mapToResponse(program);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a program' })
  @ApiParam({ name: 'id', type: String })
  @ApiResponse({ status: 204, description: 'Program deleted successfully' })
  async remove(@Param('id') id: string): Promise<void> {
    // Implementation would be added here
    throw new Error('Not implemented');
  }

  @Post(':id/publish')
  @ApiOperation({ summary: 'Publish a program' })
  @ApiParam({ name: 'id', type: String })
  @ApiResponse({
    status: 200,
    description: 'Program published successfully',
    type: ProgramResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Cannot publish program' })
  @ApiResponse({ status: 404, description: 'Program not found' })
  async publish(@Param('id') id: string): Promise<ProgramResponseDto> {
    const program = await this.publishProgram.execute(id);
    return this.mapToResponse(program);
  }

  private mapToResponse(program: Program): ProgramResponseDto {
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
      metadata: {
        producer: program.metadata?.producer,
        director: program.metadata?.director,
        originalSource: program.metadata?.originalSource,
        importedFrom: program.metadata?.importedFrom,
        importedAt: program.metadata?.importedAt,
        customFields: program.metadata?.customFields,
      },
      createdAt: program.createdAt,
      updatedAt: program.updatedAt,
    };
  }
}