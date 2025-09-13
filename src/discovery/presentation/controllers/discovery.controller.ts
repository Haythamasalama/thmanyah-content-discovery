import {
  Controller,
  Get,
  Query,
  Param,
  Post,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiQuery,
  ApiParam,
} from '@nestjs/swagger';
import { SearchService } from '../../services/search.service';
import { SearchQueryDto } from '../../dto/search-query.dto';
import {
  ProgramDiscoveryResponseDto,
  SearchResponseDto,
} from '../../dto/program-discovery-response.dto';
import { Program } from 'src/cms/entities/program.entity';

@ApiTags('Discovery')
@Controller('discovery')
export class DiscoveryController {
  constructor(private readonly searchService: SearchService) {}

  @Get('search')
  @ApiOperation({ summary: 'Search programs' })
  @ApiResponse({
    status: 200,
    description: 'Search results',
    type: SearchResponseDto,
  })
  async search(@Query() query: SearchQueryDto): Promise<SearchResponseDto> {
    const result = await this.searchService.search({
      query: query.query,
      category: query.category,
      language: query.language,
      limit: query.limit || 20,
      offset: query.offset || 0,
    });

    return {
      items: result.items.map(this.mapToResponse),
      total: result.total,
      limit: query.limit || 20,
      offset: query.offset || 0,
    };
  }

  @Get('browse')
  @ApiOperation({ summary: 'Browse all programs' })
  @ApiQuery({ name: 'category', required: false })
  @ApiQuery({ name: 'language', required: false })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'offset', required: false, type: Number })
  @ApiResponse({
    status: 200,
    description: 'Browse results',
    type: SearchResponseDto,
  })
  async browse(
    @Query('category') category?: string,
    @Query('language') language?: string,
    @Query('limit') limit?: number,
    @Query('offset') offset?: number,
  ): Promise<SearchResponseDto> {
    const result = await this.searchService.search({
      category,
      language,
      limit: limit || 20,
      offset: offset || 0,
    });

    return {
      items: result.items.map(this.mapToResponse),
      total: result.total,
      limit: limit || 20,
      offset: offset || 0,
    };
  }

  @Get('trending')
  @ApiOperation({ summary: 'Get trending programs' })
  @ApiQuery({ name: 'limit', required: false, type: Number, default: 10 })
  @ApiResponse({
    status: 200,
    description: 'Trending programs',
    type: [ProgramDiscoveryResponseDto],
  })
  async getTrending(
    @Query('limit') limit?: number,
  ): Promise<ProgramDiscoveryResponseDto[]> {
    const programs = await this.searchService.getTrending(limit || 10);
    return programs.map(this.mapToResponse);
  }

  @Get('suggestions')
  @ApiOperation({ summary: 'Get search suggestions' })
  @ApiQuery({ name: 'q', required: true, description: 'Search prefix' })
  @ApiResponse({
    status: 200,
    description: 'Search suggestions',
    type: [ProgramDiscoveryResponseDto],
  })
  async getSuggestions(@Query('q') query: string): Promise<ProgramDiscoveryResponseDto[]> {
    const programs = await this.searchService.getSuggestions(query);

    return programs.map(this.mapToResponse);
  }

  @Get('programs/:id/recommendations')
  @ApiOperation({ summary: 'Get program recommendations' })
  @ApiParam({ name: 'id', type: String })
  @ApiQuery({ name: 'limit', required: false, type: Number, default: 10 })
  @ApiResponse({
    status: 200,
    description: 'Recommended programs',
    type: [ProgramDiscoveryResponseDto],
  })
  async getRecommendations(
    @Param('id') id: string,
    @Query('limit') limit?: number,
  ): Promise<ProgramDiscoveryResponseDto[]> {
    const programs = await this.searchService.getRecommendations(
      id,
      limit || 10,
    );
    return programs.map(this.mapToResponse);
  }

  @Post('programs/:id/view')
  @ApiOperation({ summary: 'Track program view' })
  @ApiParam({ name: 'id', type: String })
  @ApiResponse({
    status: 200,
    description: 'View tracked',
  })
  async trackView(@Param('id') id: string): Promise<{ success: boolean }> {
    // Implementation would track views and update analytics
    return { success: true };
  }

  private mapToResponse(program: any): ProgramDiscoveryResponseDto {
    return {
      id: program.id,
      title: program.title,
      description: program.description,
      category: program.category,
      language: program.language,
      duration: program.duration,
      publishDate: program.publishDate,
      tags: program.tags,
      viewCount: program.viewCount,
      thumbnailUrl: program.thumbnailUrl,
      score: program.score,
    };
  }
}