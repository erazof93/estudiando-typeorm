import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";


export class CreateUserDto {

    @IsString({ message: 'El nombre debe ser una cadena de texto' })
    @MinLength(2, { message: 'El nombre debe tener al menos 2 caracteres' })
    @MaxLength(100, { message: 'El nombre no puede tener más de 100 caracteres' })
    @IsNotEmpty()
    
    name!: string;

    @IsString({ message: 'El email debe ser una cadena de texto' })
    @MinLength(2, { message: 'El email debe tener al menos 2 caracteres' })
    @MaxLength(100, { message: 'El email no puede tener más de 100 caracteres' })
    @IsNotEmpty()
    @IsEmail({},{ message: 'El email debe ser un email válido' })
    email!: string;

    @IsString({ message: 'La contraseña debe ser una cadena de texto' })
    @MinLength(2, { message: 'La contraseña debe tener al menos 2 caracteres' })
    @MaxLength(100, { message: 'La contraseña no puede tener más de 100 caracteres' })
    @IsNotEmpty()
    password!: string;

}
