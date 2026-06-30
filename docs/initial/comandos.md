# Inicializando

- comando para nest (no global)
```
pnpm dlx @nestjs/cli new .
```

- configuracion del .evn
```
pnpm add @nestjs/config
```

- instalacion de typeORM y PostgreSql
```
pnpm add @nestjs/typeorm typeorm pg
```

- instalacion de swagger
```
pnpm add @nestjs/swagger
```



## pasos a configurar
- [x] Agregar al modulo app.module.ts el env y ConfigModule.forRoot({ isGlobal: true })
- [x] Configuracion del .env
- [x] Configurar el typeorm.confic.ts
- [x] configurar base de datos para los comandos migrate(docker) revisar json
- [x] Configurar en app.module la conexion con la base de datos
- [x] Agregar swagger a main.ts
