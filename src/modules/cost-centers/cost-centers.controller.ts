import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CostCentersService } from './cost-centers.service';
import { CreateCostCenterDto } from './dto/create-cost-center.dto';
import { CostCenterSearchDto } from './dto/cost-center-search.dto';

@ApiTags('Cost Centers')
@Controller('master/cost-centers')
export class CostCentersController {
  constructor(private readonly service: CostCentersService) {}

  @Post()
  @ApiOperation({
    operationId: 'createCostCenter',
    summary: 'Create cost center',
  })
  @ApiBody({ type: CreateCostCenterDto })
  create(@Body() body: CreateCostCenterDto) {
    return this.service.create(body);
  }

  @Get()
  @ApiOperation({
    operationId: 'listCostCenters',
    summary: 'List cost centers',
  })
  list() {
    return this.service.findAll();
  }

  @Get('search')
  @ApiOperation({
    operationId: 'searchCostCenters',
    summary: 'Search cost centers',
  })
  search(@Query() query: CostCenterSearchDto) {
    const payload: any = { ...query };
    if (payload.page) payload.page = Number(payload.page);
    if (payload.page_size) payload.page_size = Number(payload.page_size);
    return this.service.search(payload);
  }

  @Get(':id')
  @ApiOperation({
    operationId: 'getCostCenterById',
    summary: 'Get cost center by id',
  })
  getById(@Param('id') id: string) {
    return this.service.findById(id);
  }
}
