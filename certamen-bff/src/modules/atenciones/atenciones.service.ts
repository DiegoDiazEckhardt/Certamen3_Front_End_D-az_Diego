import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import axios from 'axios';
import { AtencionApiDto } from './dto/atencion-api.dto';

@Injectable()
export class AtencionesService {
  async getAtenciones(): Promise<AtencionApiDto[]> {
    try {
      const response = await axios.get<AtencionApiDto[]>(
        'http://localhost:3001/api/atenciones',
      );
      return response.data;
    } catch (ex) {
      throw new InternalServerErrorException(
        'Error al obtener las atenciones médicas desde el servidor central',
      );
    }
  }

  async getAtencionById(id: string): Promise<AtencionApiDto> {
    try {
      const response = await axios.get<AtencionApiDto>(
        `http://localhost:3001/api/atenciones/${id}`,
      );
      return response.data;
    } catch (ex) {
      if (axios.isAxiosError(ex) && ex.response?.status === 404) {
        throw new NotFoundException(`Atención médica con ID ${id} no encontrada`);
      }
      throw new InternalServerErrorException(
        'Error al consultar la atención médica en el servidor central',
      );
    }
  }
}