import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import * as bcrypt from 'bcrypt'
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(private readonly userService: UsersService,  private readonly jwtService: JwtService){}


    async funLogin(email: string, password: string){

        //busca el email
        const user = await this.userService.findOneByEmail(email)
        if(!user) {
            throw new UnauthorizedException("credenciales incorrectas");
        } 

        //verificacion de la contraseña
        const verificarPass = await bcrypt.compare(password, user.password)

        if (!verificarPass){
            throw new UnauthorizedException ("password incorrecto")
        }

        //JWT
        const payload = {sub: user.id, email: user.email}; 
        const acces_token = await this.jwtService.signAsync(payload)
        

         const {password:_ ,...datos} = user; // <= desestrucutramos los datos (el ejemplo era sin el token)

        return {acces_token,
            datos
        }
        
    }
}
