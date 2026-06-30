import { Body, Controller, HttpCode, HttpStatus, Param, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/loginDto';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('login')
    @HttpCode(HttpStatus.OK) // 👈 Por defecto los POST devuelven 21, pero para un Login lo correcto es un 200 OK
    funIngresar(@Body() loginDto: LoginDto) {
        // Desestructuramos los datos validados del DTO
        const { email, password } = loginDto;

        // Ejecutamos la lógica que armamos en tu servicio
        return this.authService.funLogin(email, password)
    }

}
