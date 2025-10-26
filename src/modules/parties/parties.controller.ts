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
import { PartiesService } from './parties.service';
import { CreatePartyDto } from './dto/create-party.dto';
import { PartySearchDto } from './dto/party-search.dto';

@ApiTags('Parties')
@Controller('master/parties')
export class PartiesController {
  constructor(private readonly service: PartiesService) {}

  @Post()
  @ApiOperation({ operationId: 'createParty', summary: 'Create party' })
  @ApiBody({ type: CreatePartyDto })
  create(@Body() body: CreatePartyDto) {
    return this.service.create(body);
  }

  @Get()
  @ApiOperation({ operationId: 'listParties', summary: 'List parties' })
  list() {
    return this.service.findAll();
  }

  @Get('search')
  @ApiOperation({ operationId: 'searchParties', summary: 'Search parties' })
  search(@Query() query: PartySearchDto) {
    const payload: any = { ...query };
    if (payload.page) payload.page = Number(payload.page);
    if (payload.page_size) payload.page_size = Number(payload.page_size);
    return this.service.search(payload);
  }

  @Get(':id')
  @ApiOperation({ operationId: 'getPartyById', summary: 'Get party by id' })
  getById(@Param('id') id: string) {
    return this.service.findById(id);
  }

  @Patch(':id')
  @ApiOperation({ operationId: 'updateParty', summary: 'Update party' })
  @ApiBody({ type: CreatePartyDto })
  update(@Param('id') id: string, @Body() body: CreatePartyDto) {
    return this.service.update(id, body);
  }

  @Delete(':id')
  @ApiOperation({ operationId: 'deleteParty', summary: 'Delete party' })
  delete(@Param('id') id: string) {
    return this.service.delete(id);
  }
}
