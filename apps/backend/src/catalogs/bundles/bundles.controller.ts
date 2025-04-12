import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { BundlesService } from './providers/bundles.service';
import { CreateBundleDto } from './dto/create-bundle.dto';
import { Bundle } from './entities/bundle.entity';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../../identity/auth/guards/jwt-auth.guard';

@ApiTags('Bundles')
@Controller('bundles')
export class BundlesController {
  constructor(private readonly bundlesService: BundlesService) {}

  /**
   * Create a new bundle of products
   *
   * @param {CreateBundleDto} createBundleDto - DTO containing bundle data
   * @returns {Promise<Bundle>} The created bundle
   */
  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new bundle of products' })
  @ApiBody({ type: CreateBundleDto })
  @ApiResponse({
    status: 201,
    description: 'Bundle successfully created',
    schema: {
      example: {
        status: 'success',
        message: 'Bundle created successfully',
        data: {
          id: 'uuid',
          name: 'Beginner Programming Pack',
          slug: 'beginner-programming-pack',
          discount: 20,
          products: [
            { id: 'uuid', title: 'Intro to Python' },
            { id: 'uuid', title: 'Learn JavaScript' },
          ],
        },
      },
    },
  })
  @ApiResponse({ status: 409, description: 'Bundle already exists' })
  create(@Body() createBundleDto: CreateBundleDto): Promise<Bundle> {
    return this.bundlesService.createOne(createBundleDto);
  }
}
