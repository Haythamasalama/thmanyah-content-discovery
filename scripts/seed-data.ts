import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module';
import { CreateProgram } from '../src/cms/use-cases/create-program.use-case';
import { SearchService } from '../src/discovery/services/search.service';
import { ProgramStatus } from '../src/cms/value-objects/program-status.enum';

async function seedData() {
  const app = await NestFactory.create(AppModule);
  const createProgram = app.get(CreateProgram);
  const searchService = app.get(SearchService);

  console.log('Seeding sample data...');

  // Sample Thmanyah programs data
  const samplePrograms = [
    {
      title: 'ثمانية - البودكاست الثقافي',
      description: 'بودكاست يناقش القضايا الثقافية والاجتماعية المعاصرة في الوطن العربي',
      category: 'ثقافة',
      language: 'ar',
      duration: 3600,
      status: ProgramStatus.PUBLISHED,
      tags: ['ثقافة', 'مجتمع', 'حوار'],
      metadata: {
        producer: 'ثمانية',
        originalSource: 'Thmanyah Platform',
        customFields: {
          region: 'Middle East',
          targetAudience: 'Adults 25-45',
        },
      },
    },
    {
      title: 'فنجان - بودكاست الشركات الناشئة',
      description: 'بودكاست يستكشف عالم ريادة الأعمال والشركات الناشئة في المنطقة',
      category: 'أعمال',
      language: 'ar',
      duration: 2700,
      status: ProgramStatus.PUBLISHED,
      tags: ['ريادة الأعمال', 'تكنولوجيا', 'استثمار'],
      metadata: {
        producer: 'ثمانية',
        originalSource: 'Thmanyah Platform',
        customFields: {
          region: 'Middle East',
          targetAudience: 'Entrepreneurs',
        },
      },
    },
    {
      title: 'أرباع - البودكاست الاقتصادي',
      description: 'بودكاست يحلل الأخبار الاقتصادية ويناقش التوجهات المالية',
      category: 'اقتصاد',
      language: 'ar',
      duration: 3200,
      status: ProgramStatus.PUBLISHED,
      tags: ['اقتصاد', 'مالية', 'أسواق'],
      metadata: {
        producer: 'ثمانية',
        originalSource: 'Thmanyah Platform',
        customFields: {
          region: 'GCC',
          targetAudience: 'Finance professionals',
        },
      },
    },
    {
      title: 'بيكاسو - بودكاست الفن والإبداع',
      description: 'رحلة في عالم الفن التشكيلي والإبداع البصري',
      category: 'فنون',
      language: 'ar',
      duration: 2400,
      status: ProgramStatus.PUBLISHED,
      tags: ['فن', 'إبداع', 'تصميم'],
      metadata: {
        producer: 'ثمانية',
        originalSource: 'Thmanyah Platform',
        customFields: {
          region: 'Middle East',
          targetAudience: 'Artists and designers',
        },
      },
    },
    {
      title: 'وثائقي: تاريخ المملكة العربية السعودية',
      description: 'فيلم وثائقي يستكشف تاريخ المملكة العربية السعودية من التأسيس حتى اليوم',
      category: 'تاريخ',
      language: 'ar',
      duration: 5400,
      status: ProgramStatus.PUBLISHED,
      tags: ['تاريخ', 'وثائقي', 'السعودية'],
      metadata: {
        producer: 'ثمانية',
        director: 'أحمد الشمراني',
        originalSource: 'Thmanyah Documentaries',
        customFields: {
          region: 'Saudi Arabia',
          type: 'Documentary',
        },
      },
    },
  ];

  try {
    for (const programData of samplePrograms) {
      console.log(`Creating program: ${programData.title}`);
      const program = await createProgram.execute(programData);
      
      // Index the program in Elasticsearch
      await searchService.indexProgram({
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
        createdAt: program.createdAt,
        updatedAt: program.updatedAt,
      });
      
      console.log(`✓ Created program: ${program.title} (ID: ${program.id})`);
    }

    console.log('✅ Seed data created successfully!');
  } catch (error) {
    console.error('❌ Error seeding data:', error);
  } finally {
    await app.close();
  }
}

seedData();