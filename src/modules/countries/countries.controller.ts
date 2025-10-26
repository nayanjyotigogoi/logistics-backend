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
import { CountriesService } from './countries.service';
import { CreateCountryDto } from './dto/create-country.dto';
import { CountrySearchDto } from './dto/country-search.dto';

@ApiTags('Countries')
@Controller('master/countries')
export class CountriesController {
  constructor(private readonly service: CountriesService) {}

  @Post()
  @ApiOperation({ operationId: 'createCountry', summary: 'Create country' })
  @ApiBody({ type: CreateCountryDto })
  create(@Body() body: CreateCountryDto) {
    return this.service.create(body);
  }

  @Get()
  @ApiOperation({ operationId: 'listCountries', summary: 'List countries' })
  list() {
    return this.service.findAll();
  }

  @Get('search')
  @ApiOperation({ operationId: 'searchCountries', summary: 'Search countries' })
  search(@Query() query: CountrySearchDto) {
    const payload: any = { ...query };
    if (payload.page) payload.page = Number(payload.page);
    if (payload.page_size) payload.page_size = Number(payload.page_size);
    return this.service.search(payload);
  }

  @Get(':id')
  @ApiOperation({ operationId: 'getCountryById', summary: 'Get country by id' })
  getById(@Param('id') id: string) {
    return this.service.findById(id);
  }

  @Patch(':id')
  @ApiOperation({ operationId: 'updateCountry', summary: 'Update country' })
  @ApiBody({ type: CreateCountryDto })
  update(@Param('id') id: string, @Body() body: CreateCountryDto) {
    return this.service.update(id, body);
  }

  @Delete(':id')
  @ApiOperation({ operationId: 'deleteCountry', summary: 'Delete country' })
  delete(@Param('id') id: string) {
    return this.service.delete(id);
  }
}
