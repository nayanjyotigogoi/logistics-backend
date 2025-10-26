import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiBody, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CommoditiesService } from './commodities.service';
import { CreateCommodityDto } from './dto/create-commodity.dto';
import { CommoditySearchDto } from './dto/commodity-search.dto';

@ApiTags('Commodities')
@Controller('master/commodities')
export class CommoditiesController {
  constructor(private readonly service: CommoditiesService) {}

  @Post()
  @ApiOperation({ operationId: 'createCommodity', summary: 'Create commodity' })
  @ApiBody({ type: CreateCommodityDto })
  create(@Body() body: CreateCommodityDto) {
    return this.service.create(body);
  }

  @Get()
  @ApiOperation({ operationId: 'listCommodities', summary: 'List commodities' })
  list() {
    return this.service.findAll();
  }

  @Get('search')
  @ApiOperation({
    operationId: 'searchCommodities',
    summary: 'Search commodities',
  })
  search(@Query() query: CommoditySearchDto) {
    const payload: any = { ...query };
    if (payload.page) payload.page = Number(payload.page);
    if (payload.page_size) payload.page_size = Number(payload.page_size);
    return this.service.search(payload);
  }

  @Get(':id')
  @ApiOperation({
    operationId: 'getCommodityById',
    summary: 'Get commodity by id',
  })
  getById(@Param('id') id: string) {
    return this.service.findById(id);
  }

  @Patch(':id')
  @ApiOperation({ operationId: 'updateCommodity', summary: 'Update commodity' })
  @ApiBody({ type: CreateCommodityDto })
  update(@Param('id') id: string, @Body() body: CreateCommodityDto) {
    return this.service.update(id, body);
  }

  @Delete(':id')
  @ApiOperation({ operationId: 'deleteCommodity', summary: 'Delete commodity' })
  delete(@Param('id') id: string) {
    return this.service.delete(id);
  }
}
