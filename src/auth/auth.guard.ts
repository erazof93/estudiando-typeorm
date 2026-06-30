import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { jwtConstants } from './constants';

@Injectable()
export class AuthGuard implements CanActivate {

  //agregamos el constructor de jwtServices
  constructor(private readonly jwtService:JwtService){}

  async canActivate( context: ExecutionContext): Promise<boolean>{

    const request = context.switchToHttp().getRequest();


    // 1. Extraemos de forma segura el tipo y el token
    const [type, token] = request.headers.authorization?.split(' ') ?? [];

    // 2. Validamos estrictamente que sea un esquema Bearer y que el token exista
    if (type !== 'Bearer' ||!token) {
      throw new UnauthorizedException('Token de autenticación no encontrado o formato inválido.');
    }
 
    try {
      // 3. Verificamos el token de forma asíncrona
      // (Idealmente reemplaza jwtConstants.secret por una variable de entorno)
      const payload = await this.jwtService.verifyAsync(token, {secret: jwtConstants.secret});

      // 4. Inyectamos el payload (los datos del usuario clonados en el JWT) a la request
      request['user'] = payload;

    } catch {
      throw new UnauthorizedException('Token inválido o expirado.');
    }

    return true;
  }
 




    /*

    // 1. Obtenemos el objeto Request de Express desde el contexto de NestJS
    const request = context.switchToHttp().getRequest();

    // 2. Extraemos el token del Header 'Authorization'
    const token = this.extractTokenFromHeader(request);

    // Si no hay token, el Guard deniega el acceso lanzando un 401
    if (!token) {
      throw new UnauthorizedException('Token de autenticación no encontrado.');
    }

    try {
      // 3. Verificamos que el token sea auténtico y no haya expirado
      // Como configuramos el secret en el módulo, aquí automáticamente lo detecta
      const payload = await this.jwtService.verifyAsync(token, {secret: jwtConstants.secret});
      
      // 4. ¡La magia de NestJS! Inyectamos el payload (id, email) directamente en el request
      // De esta forma, cualquier controlador protegido podrá saber qué usuario está operando
      request['user'] = payload;
    } catch {
      // Si la firma es falsa, se alteró el token o expiró, entra al catch
      throw new UnauthorizedException('Token inválido o expirado.');
    }

    return true;
  }

  // Método ayudante para extraer el token en formato 'Bearer <TOKEN>'
  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }*/








}
