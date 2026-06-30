import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt'



@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}



  async create(createUserDto: CreateUserDto) {

    const { email, password} = createUserDto; // <= traigo sus atributos del DTO que se va a modificar
    const existingUser = await this.userRepository.findOneBy({email});  // <= busco si ya existe un usuario con ese email (trae el objeto completo)
    if (existingUser){
      throw new ConflictException(`El email ${email} ya está registrado`); // <= ConflictException error 409
    }

    const saltOrRounds = 12; // <= cantidad de codigo
    const hashedPassword = await bcrypt.hash(password , saltOrRounds)


    // const newUser = this.userRepository.create(createUserDto);
    // return await this.userRepository.save(newUser);

    const newUser = this.userRepository.create({
      ...createUserDto,
      password:hashedPassword,
    })
    
    //return await this.userRepository.save(newUser); // <== esto lo guarda y nos responder todo el objeto incluyendo el password (hasheado)

    const savedUser = await this.userRepository.save(newUser) //<= guarda el objeto
    const {password: _, ...restoDatos} = savedUser;           // <= separa el password del resto del objeto
    return restoDatos;                                        // <= muestra la difernecia (sin el password)
  }

  async findAll() {
    return await this.userRepository.find();
  }

  async findOne(id: string) {
    const user = await this.userRepository.findOneBy({ id:id });
    if (!user) {
      throw new NotFoundException(`Usuario con ID ${id} no fue encontrado`);
    }
    return user;
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    const user = await this.findOne(id);

    const updatedUser = this.userRepository.merge(user, updateUserDto);
    return await this.userRepository.save(updatedUser);
  }

  async remove(id: string) {
    const user = await this.findOne(id);
    await this.userRepository.remove(user);
    return { deleted: true, message: `Usuario con ID ${id} eliminado con éxito` };
  }


  // ======== Captura email para el login
    async findOneByEmail(email: string) {
    return await this.userRepository.findOneBy({ email:email });
    }
}
