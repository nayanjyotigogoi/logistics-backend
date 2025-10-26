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
import { CitiesService } from './cities.service';
import { CreateCityDto } from './dto/create-city.dto';
import { CitySearchDto } from './dto/city-search.dto';

@ApiTags('Cities')
@Controller('master/cities')
export class CitiesController {
  constructor(private readonly service: CitiesService) {}

  @Post()
  @ApiOperation({ operationId: 'createCity', summary: 'Create city' })
  @ApiBody({ type: CreateCityDto })
  create(@Body() body: CreateCityDto) {
    return this.service.create(body);
  }

  @Get()
  @ApiOperation({ operationId: 'listCities', summary: 'List cities' })
  list() {
    return this.service.findAll();
  }

  @Get('search')
  @ApiOperation({ operationId: 'searchCities', summary: 'Search cities' })
  search(@Query() query: CitySearchDto) {
    const payload: any = { ...query };
    if (payload.page) payload.page = Number(payload.page);
    if (payload.page_size) payload.page_size = Number(payload.page_size);
    return this.service.search(payload);
  }

  @Get(':id')
  @ApiOperation({ operationId: 'getCityById', summary: 'Get city by id' })
  getById(@Param('id') id: string) {
    return this.service.findById(id);
  }

  @Patch(':id')
  @ApiOperation({ operationId: 'updateCity', summary: 'Update city' })
  @ApiBody({ type: CreateCityDto })
  update(@Param('id') id: string, @Body() body: CreateCityDto) {
    return this.service.update(id, body);
  }

  @Delete(':id')
  @ApiOperation({ operationId: 'deleteCity', summary: 'Delete city' })
  delete(@Param('id') id: string) {
    return this.service.delete(id);
  }
}
