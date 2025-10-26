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
import { ApiBody, ApiOperation, ApiTags, ApiQuery } from '@nestjs/swagger';
import { CarriersService } from './carriers.service';
import { CreateCarrierDto } from './dto/create-carrier.dto';
import { CarrierSearchDto } from './dto/carrier-search.dto';

@ApiTags('Carriers')
@Controller('master/carriers')
export class CarriersController {
  constructor(private readonly service: CarriersService) {}

  @Post()
  @ApiOperation({ operationId: 'createCarrier', summary: 'Create carrier' })
  @ApiBody({ type: CreateCarrierDto })
  create(@Body() body: CreateCarrierDto) {
    return this.service.create(body);
  }

  @Get()
  @ApiOperation({ operationId: 'listCarriers', summary: 'List carriers' })
  list() {
    return this.service.findAll();
  }

  @Get('search')
  @ApiOperation({ operationId: 'searchCarriers', summary: 'Search carriers' })
  @ApiQuery({ name: 'carrier_id', required: false, type: Number })
  @ApiQuery({ name: 'carrier_name', required: false, type: String })
  @ApiQuery({ name: 'carrier_code', required: false, type: String })
  @ApiQuery({ name: 'type', required: false, type: String })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'page_size', required: false, type: Number })
  @ApiQuery({ name: 'sort_by', required: false, type: String })
  @ApiQuery({ name: 'sort_dir', required: false, enum: ['ASC', 'DESC'] })
  async search(@Query() query: CarrierSearchDto) {
    const payload: any = { ...query };
    if (payload.page) payload.page = Number(payload.page);
    if (payload.page_size) payload.page_size = Number(payload.page_size);
    if (payload.carrier_id) payload.carrier_id = Number(payload.carrier_id);

    return this.service.search(payload);
  }

  @Get(':id')
  @ApiOperation({ operationId: 'getCarrierById', summary: 'Get carrier by id' })
  getById(@Param('id') id: string) {
    return this.service.findById(id);
  }

  @Patch(':id')
  @ApiOperation({ operationId: 'updateCarrier', summary: 'Update carrier' })
  @ApiBody({ type: CreateCarrierDto })
  update(@Param('id') id: string, @Body() body: CreateCarrierDto) {
    return this.service.update(id, body);
  }

  @Delete(':id')
  @ApiOperation({ operationId: 'deleteCarrier', summary: 'Delete carrier' })
  delete(@Param('id') id: string) {
    return this.service.delete(id);
  }
}
