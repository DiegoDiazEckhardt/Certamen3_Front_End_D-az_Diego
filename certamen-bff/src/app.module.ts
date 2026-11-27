import { Module } from '@nestjs/common';
import { AtencionesModule } from './modules/atenciones/atenciones.module';

@Module({
  imports: [AtencionesModule],
})
export class AppModule {}
