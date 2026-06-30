# Configuracion para typeORM
 ## PARA EL USO DE MIGRACI0NES

### PASO 1:
#### crear la carpera src/database/typeorm.config.ts

- [x] agregar la dependencia dotenv
```
pnpm add dotenv
```
```
import { DataSource } from 'typeorm';
import { config } from 'dotenv';

config();

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  entities: [__dirname + '/../**/*.entity{.ts,.js}'],
  migrations: [__dirname + '/migrations/*{.ts,.js}'],
  synchronize: false,
});

```



#### ahora en el json apuntar la carpeta para usar el cli
```
    "typeorm": "ts-node -r tsconfig-paths/register ./node_modules/typeorm/cli.js",
    "migration:generate": "pnpm typeorm migration:generate -d src/database/typeorm.config.ts",
    "migration:run": "pnpm typeorm migration:run -d src/database/typeorm.config.ts",
    "migration:revert": "pnpm typeorm migration:revert -d src/database/typeorm.config.ts",
    "migration:show": "pnpm typeorm migration:show -d src/database/typeorm.config.ts"
```
### PASO 2
#### crear la carpera src/database/migrations es aca donde se va a generar la migracion
#### genera la migracion en la carpeta src/database/migrations
```
pnpm migration:generate src/database/migrations/usuariov1
```
#### envia las migraciones a la base de datos real
```
pnpm migration:run 
```

## CONFIGURACION PARA LA CONEXION HACIA LA BASE (CRUD, TRANFERENCIA DE DATOS, ETC)
### PASO 1
#### agregar al app.module los parametros dentro del <strong>imports</strong>
```
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      autoLoadEntities: true,
      synchronize: false,
    })
```

