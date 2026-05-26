import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import {LogRecordService} from './log-record.service';
import {CreateLogRecordDto} from './dto/create-log-record.dto';
import {QueryLogRecordDto} from './dto/query-log-record.dto';

@Controller('log-records')
export class LogRecordController {
  constructor(private readonly logRecordService: LogRecordService) {}

  @Post()
  public async create(@Body() createLogRecordDto: CreateLogRecordDto) {
    return this.logRecordService.create(createLogRecordDto);
  }

  @Get()
  public async findAll(@Query() query: QueryLogRecordDto) {
    return this.logRecordService.findAll(query);
  }

  @Get(':id')
  public async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.logRecordService.findOne(id);
  }

  @Patch(':id')
  public async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateLogRecordDto: Partial<CreateLogRecordDto>,
  ) {
    return this.logRecordService.update(id, updateLogRecordDto);
  }

  @Delete(':id')
  public async remove(@Param('id', ParseIntPipe) id: number) {
    return this.logRecordService.remove(id);
  }
}
