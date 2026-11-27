import { Controller, Get, Param } from '@nestjs/common';
import { AtencionesService } from './atenciones.service';
import { AtencionClientDto } from './dto/atencion-client.dto';
import { AtencionesMapper } from './mapper/atenciones.mapper';

@Controller('api/atenciones')
export class AtencionesController {
  constructor(private readonly atencionesService: AtencionesService) {}

  @Get()
  async getAtenciones(): Promise<AtencionClientDto[]> {
    const atencionesApi = await this.atencionesService.getAtenciones();
    const mapper = new AtencionesMapper();
    const atenciones = atencionesApi.map((a) => mapper.toAtencion(a));
    return atenciones;
  }

  @Get(':id')
  async getAtencionById(@Param('id') id: string): Promise<AtencionClientDto> {
    const atencionApi = await this.atencionesService.getAtencionById(id);
    const mapper = new AtencionesMapper();
    const atencion = mapper.toAtencion(atencionApi);
    return atencion;
  }
}