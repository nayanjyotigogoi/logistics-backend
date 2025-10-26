import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiTags, ApiQuery } from '@nestjs/swagger';
import { JobsService } from './jobs.service';
import { CreateJobDto } from './dto/create-job.dto';
import { JobSearchDto } from './dto/job-search.dto';

@ApiTags('Jobs')
@Controller('master/jobs')
export class JobsController {
  constructor(private readonly service: JobsService) {}

  @Post()
  @ApiOperation({ operationId: 'createJob', summary: 'Create job' })
  @ApiBody({ type: CreateJobDto })
  create(@Body() body: CreateJobDto) {
    // convert ISO date strings from DTO to Date objects expected by the Job entity
    const payload: any = { ...body };
    if (payload.job_date) payload.job_date = new Date(payload.job_date);
    if (payload.eta) payload.eta = new Date(payload.eta);
    if (payload.etd) payload.etd = new Date(payload.etd);
    return this.service.create(payload);
  }

  @Get()
  @ApiOperation({ operationId: 'listJobs', summary: 'List jobs' })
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
    description: 'Search by job number',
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
  @ApiOperation({ operationId: 'searchJobs', summary: 'Search jobs' })
  @ApiQuery({ name: 'job_number', required: false, type: String })
  @ApiQuery({
    name: 'job_number_match',
    required: false,
    enum: ['exact', 'contains', 'startsWith'],
  })
  async search(@Query() query: JobSearchDto) {
    // transform ISO date strings to Date objects
    const payload: any = { ...query };
    if (payload.job_date_from)
      payload.job_date_from = new Date(payload.job_date_from);
    if (payload.job_date_to)
      payload.job_date_to = new Date(payload.job_date_to);
    if (payload.page) payload.page = Number(payload.page);
    if (payload.page_size) payload.page_size = Number(payload.page_size);

    return this.service.search(payload);
  }

  @Get(':id')
  @ApiOperation({ operationId: 'getJobById', summary: 'Get job by id' })
  getById(@Param('id') id: string) {
    return this.service.findById(id);
  }
}
