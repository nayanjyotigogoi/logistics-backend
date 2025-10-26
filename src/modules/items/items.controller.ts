import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiBody, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ItemsService } from './items.service';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { ItemSearchDto } from './dto/item-search.dto';

@ApiTags('Items')
@Controller('master/items')
export class ItemsController {
  constructor(private readonly service: ItemsService) {}

  @Post()
  @ApiOperation({ operationId: 'createItem', summary: 'Create item' })
  @ApiBody({ type: CreateItemDto })
  create(@Body() body: CreateItemDto) {
    return this.service.create(body);
  }

  @Patch(':id')
  @ApiOperation({ operationId: 'updateItem', summary: 'Update item' })
  @ApiBody({ type: UpdateItemDto })
  update(@Param('id') id: string, @Body() body: UpdateItemDto) {
    return this.service.update(id, body);
  }

  @Get()
  @ApiOperation({ operationId: 'listItems', summary: 'List items' })
  list() {
    return this.service.findAll();
  }

  @Get('search')
  @ApiOperation({ operationId: 'searchItems', summary: 'Search items' })
  search(@Query() query: ItemSearchDto) {
    const payload: any = { ...query };
    if (payload.page) payload.page = Number(payload.page);
    if (payload.page_size) payload.page_size = Number(payload.page_size);
    return this.service.search(payload);
  }

  @Get(':id')
  @ApiOperation({ operationId: 'getItemById', summary: 'Get item by id' })
  getById(@Param('id') id: string) {
    return this.service.findById(id);
  }
}
