import {Test, TestingModule} from '@nestjs/testing';
import {LogRecordController} from './log-record.controller';
import {LogRecordService} from './log-record.service';

describe('LogRecordController', () => {
  let controller: LogRecordController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LogRecordController],
      providers: [LogRecordService],
    }).compile();

    controller = module.get<LogRecordController>(LogRecordController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
