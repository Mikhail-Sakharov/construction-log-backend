import {Test, TestingModule} from '@nestjs/testing';
import {LogRecordService} from './log-record.service';

describe('LogRecordService', () => {
  let service: LogRecordService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LogRecordService],
    }).compile();

    service = module.get<LogRecordService>(LogRecordService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
