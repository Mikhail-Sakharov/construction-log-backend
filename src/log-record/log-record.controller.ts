import {Controller} from '@nestjs/common';
import {LogRecordService} from './log-record.service';

@Controller('log-record')
export class LogRecordController {
  constructor(private readonly logRecordService: LogRecordService) {}
}
