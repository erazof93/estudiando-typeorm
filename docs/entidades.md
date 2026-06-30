# Creacion de entidades

### Pasa 1:
- [x] agregar la entidad con el comando, esto hace que automaticamente se importe la entidad en appmodules
```
pnpm exec nest generate resource users --no-spec
```

### Paso 2:
- [x] en el module de la entidad creada, se tiene que agregar el <strong>imports</strong> imports: [TypeOrmModule.forFeature([User])]

### Paso 3:

-[x] en users entites decorar con @Entity
```
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class User {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({type: 'varchar', length: 255})
    name!: string;

    @Column({unique: true, type: 'varchar', length: 255})
    email!: string;

    @Column()
    password!: string;
}
```

### Paso 4: users.service.ts
-[x] decorar con @Injectable(), luego inyectar la dependencia y agregar sus metodos. ejemplo CRUD

### Paso 5: agregar el DTO con sus class validater
-[x] Instalar el class validator
```
 pnpm add class-validator class-transformer
```
-[x] agregar en main.ts 
```
app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true,            // 🧹 Limpia el body: quita cualquier propiedad que no esté en el DTO
    forbidNonWhitelisted: true, // 🚫 Si envían propiedades de más, rechaza la petición con un error 400
    transform: true,            // 🔄 Transforma automáticamente los tipos (ej: de string a number en los IDs/Query params)
  }),
);
```