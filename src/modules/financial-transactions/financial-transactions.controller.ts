import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiTags } from '@nestjs/swagger';
import { FinancialTransactionsService } from './financial-transactions.service';
import { CreateFinancialTransactionDto } from './dto/create-financial-transaction.dto';
import { FinancialTransactionSearchDto } from './dto/financial-transaction-search.dto';

@ApiTags('Financial Transactions')
@Controller('master/financial-transactions')
export class FinancialTransactionsController {
  constructor(private readonly service: FinancialTransactionsService) {}

  @Post()
  @ApiOperation({
    operationId: 'createFinancialTransaction',
    summary: 'Create financial transaction',
  })
  @ApiBody({ type: CreateFinancialTransactionDto })
  create(@Body() body: CreateFinancialTransactionDto) {
    const payload: any = { ...body };
    if (payload.transaction_date)
      payload.transaction_date = new Date(payload.transaction_date);
    return this.service.create(payload);
  }

  @Get()
  @ApiOperation({
    operationId: 'listFinancialTransactions',
    summary: 'List financial transactions',
  })
  list() {
    return this.service.findAll();
  }

  @Get('search')
  @ApiOperation({
    operationId: 'searchFinancialTransactions',
    summary: 'Search financial transactions',
  })
  search(@Query() query: FinancialTransactionSearchDto) {
    const payload: any = { ...query };
    if (payload.page) payload.page = Number(payload.page);
    if (payload.page_size) payload.page_size = Number(payload.page_size);
    if (payload.transaction_date_from)
      payload.transaction_date_from = new Date(payload.transaction_date_from);
    if (payload.transaction_date_to)
      payload.transaction_date_to = new Date(payload.transaction_date_to);
    return this.service.search(payload);
  }

  @Get(':id')
  @ApiOperation({
    operationId: 'getFinancialTransactionById',
    summary: 'Get financial transaction by id',
  })
  getById(@Param('id') id: string) {
    return this.service.findById(id);
  }
}
