import {Module} from '@nestjs/common';
import {AppController} from './app.controller';
import {AppService} from './app.service';
import {PrismaModule} from './prisma.module';
import {WorkTypeModule} from './work-type/work-type.module';

@Module({
  imports: [PrismaModule, WorkTypeModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
