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
import { PortsAirportsService } from './ports-airports.service';
import { CreatePortAirportDto } from './dto/create-port-airport.dto';
import { PortAirportSearchDto } from './dto/port-airport-search.dto';

@ApiTags('Ports/Airports')
@Controller('master/ports-airports')
export class PortsAirportsController {
  constructor(private readonly service: PortsAirportsService) {}

  @Post()
  @ApiOperation({
    operationId: 'createPortAirport',
    summary: 'Create port/airport',
  })
  @ApiBody({ type: CreatePortAirportDto })
  create(@Body() body: CreatePortAirportDto) {
    return this.service.create(body);
  }

  @Get()
  @ApiOperation({
    operationId: 'listPortsAirports',
    summary: 'List ports/airports',
  })
  list() {
    return this.service.findAll();
  }

  @Get('search')
  @ApiOperation({
    operationId: 'searchPortsAirports',
    summary: 'Search ports/airports',
  })
  search(@Query() query: PortAirportSearchDto) {
    const payload: any = { ...query };
    if (payload.page) payload.page = Number(payload.page);
    if (payload.page_size) payload.page_size = Number(payload.page_size);
    return this.service.search(payload);
  }

  @Get(':id')
  @ApiOperation({
    operationId: 'getPortAirportById',
    summary: 'Get port/airport by id',
  })
  getById(@Param('id') id: string) {
    return this.service.findById(id);
  }

  @Patch(':id')
  @ApiOperation({
    operationId: 'updatePortAirport',
    summary: 'Update port/airport',
  })
  @ApiBody({ type: CreatePortAirportDto })
  update(@Param('id') id: string, @Body() body: CreatePortAirportDto) {
    return this.service.update(id, body);
  }

  @Delete(':id')
  @ApiOperation({
    operationId: 'deletePortAirport',
    summary: 'Delete port/airport',
  })
  delete(@Param('id') id: string) {
    return this.service.delete(id);
  }
}
