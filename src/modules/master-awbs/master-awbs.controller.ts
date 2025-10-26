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
import { MasterAwbsService } from './master-awbs.service';
import { CreateMasterAwbDto } from './dto/create-master-awb.dto';
import { MasterAwbSearchDto } from './dto/master-awb-search.dto';

@ApiTags('Master AWBs')
@Controller('master/master-awbs')
export class MasterAwbsController {
  constructor(private readonly service: MasterAwbsService) {}

  @Post()
  @ApiOperation({
    operationId: 'createMasterAwb',
    summary: 'Create master AWB',
  })
  @ApiBody({ type: CreateMasterAwbDto })
  create(@Body() body: CreateMasterAwbDto) {
    const payload: any = { ...body };
    if (payload.issue_date) payload.issue_date = new Date(payload.issue_date);
    return this.service.create(payload);
  }

  @Get()
  @ApiOperation({ operationId: 'listMasterAwbs', summary: 'List master AWBs' })
  list() {
    return this.service.findAll();
  }

  @Get('search')
  @ApiOperation({
    operationId: 'searchMasterAwbs',
    summary: 'Search master AWBs',
  })
  @ApiQuery({ name: 'master_id', required: false, type: Number })
  @ApiQuery({ name: 'job_id', required: false, type: Number })
  async search(@Query() query: MasterAwbSearchDto) {
    const payload: any = { ...query };
    if (payload.page) payload.page = Number(payload.page);
    if (payload.page_size) payload.page_size = Number(payload.page_size);
    return this.service.search(payload);
  }

  @Get(':id')
  @ApiOperation({
    operationId: 'getMasterAwbById',
    summary: 'Get master AWB by id',
  })
  getById(@Param('id') id: string) {
    return this.service.findById(id);
  }

  @Put(':id')
  @ApiOperation({
    operationId: 'updateMasterAwb',
    summary: 'Update master AWB',
  })
  @ApiBody({ type: CreateMasterAwbDto })
  update(@Param('id') id: string, @Body() body: CreateMasterAwbDto) {
    const payload: any = { ...body };
    if (payload.issue_date) payload.issue_date = new Date(payload.issue_date);
    return this.service.update(id, payload);
  }

  @Delete(':id')
  @ApiOperation({
    operationId: 'deleteMasterAwb',
    summary: 'Delete master AWB',
  })
  delete(@Param('id') id: string) {
    return this.service.delete(id);
  }
}
