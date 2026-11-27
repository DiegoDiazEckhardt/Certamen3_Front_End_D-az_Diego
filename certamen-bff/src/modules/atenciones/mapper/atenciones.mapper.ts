import { AtencionApiDto } from '../dto/atencion-api.dto';
import { AtencionClientDto } from '../dto/atencion-client.dto';

export class AtencionesMapper {
  public toAtencion(atencionApi: AtencionApiDto): AtencionClientDto {
    const atencion = new AtencionClientDto();

    atencion.id = atencionApi.id;
    atencion.paciente = atencionApi.pacienteNombre.charAt(0) + '. ' + atencionApi.pacienteApellido;
    atencion.medico = atencionApi.medicoNombre.charAt(0) + '. ' + atencionApi.medicoApellido;
    atencion.especialidad = atencionApi.especialidad.toLowerCase();
    atencion.fechaHora = atencionApi.fechaHora;
    atencion.prevision = atencionApi.prevision;
    atencion.estado = atencionApi.estado;

    if (atencionApi.prevision === 'FONASA') {
      atencion.copagoEstimado = atencionApi.valorConsulta * 0.2;
    } else if (atencionApi.prevision === 'ISAPRE') {
      atencion.copagoEstimado = atencionApi.valorConsulta * 0.3;
    } else {
      atencion.copagoEstimado = atencionApi.valorConsulta;
    }

    return atencion;
  }
}