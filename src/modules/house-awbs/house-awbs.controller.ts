import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ApiBody, ApiOperation, ApiTags, ApiQuery } from '@nestjs/swagger';
import { HouseAwbsService } from './house-awbs.service';
import { CreateHouseAwbDto } from './dto/create-house-awb.dto';
import { HouseAwbSearchDto } from './dto/house-awb-search.dto';

@ApiTags('House AWBs')
@Controller('master/house-awbs')
export class HouseAwbsController {
  constructor(private readonly service: HouseAwbsService) {}

  @Post()
  @ApiOperation({ operationId: 'createHouseAwb', summary: 'Create house AWB' })
  @ApiBody({ type: CreateHouseAwbDto })
  create(@Body() body: CreateHouseAwbDto) {
    const payload: any = { ...body };
    if (payload.issue_date) payload.issue_date = new Date(payload.issue_date);
    return this.service.createWithItems(payload);
  }

  @Get()
  @ApiOperation({ operationId: 'listHouseAwbs', summary: 'List house AWBs' })
  @ApiQuery({
    name: 'page',
    required: false,
    type: Number,
    description: 'Page number (default: 1)',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Items per page (default: 10)',
  })
  @ApiQuery({
    name: 'search',
    required: false,
    type: String,
    description: 'Search by house number',
  })
  list(@Query() query: any) {
    const { page = 1, limit = 10, search } = query;
    return this.service.findAll({
      page: Number(page),
      limit: Number(limit),
      search,
    });
  }

  @Get('search')
  @ApiOperation({
    operationId: 'searchHouseAwbs',
    summary: 'Search house AWBs',
  })
  @ApiQuery({ name: 'house_id', required: false, type: String })
  @ApiQuery({ name: 'house_number', required: false, type: String })
  @ApiQuery({ name: 'job_id', required: false, type: String })
  @ApiQuery({ name: 'master_id', required: false, type: String })
  @ApiQuery({ name: 'shipper_id', required: false, type: String })
  @ApiQuery({ name: 'consignee_id', required: false, type: String })
  @ApiQuery({ name: 'status', required: false, type: String })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'page_size', required: false, type: Number })
  async search(@Query() query: HouseAwbSearchDto) {
    const payload: any = { ...query };
    if (payload.page) payload.page = Number(payload.page);
    if (payload.page_size) payload.page_size = Number(payload.page_size);

    return this.service.search(payload);
  }

  @Get(':id')
  @ApiOperation({
    operationId: 'getHouseAwbById',
    summary: 'Get house AWB by id',
  })
  getById(@Param('id') id: string) {
    return this.service.findById(id);
  }

  @Put(':id')
  @ApiOperation({ operationId: 'updateHouseAwb', summary: 'Update house AWB' })
  @ApiBody({ type: CreateHouseAwbDto })
  update(@Param('id') id: string, @Body() body: CreateHouseAwbDto) {
    return this.service.update(id, body);
  }

  @Delete(':id')
  @ApiOperation({ operationId: 'deleteHouseAwb', summary: 'Delete house AWB' })
  delete(@Param('id') id: string) {
    return this.service.delete(id);
  }
}
