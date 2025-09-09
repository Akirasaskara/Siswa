import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserController } from './user/user.controller';
import { UserService } from './user/user.service';
import { TodosModule } from './todos/todos.module';
import { SiswaController } from './siswa/siswa.controller';
import { TodosController } from './todos/todos.controller';
import { SiswaService } from './siswa/siswa.service';
import { siswaModule } from './siswa/siswa.module';

@Module({
  imports: [TodosModule, siswaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
