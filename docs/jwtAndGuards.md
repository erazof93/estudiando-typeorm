## Integracion de json web token (jwt)

### Paso 1
-[x] instalar la libreria
```
pnpm add @nestjs/jwt
```
-[x] trabajamos igual en el auth.service (inyectamos la dependencia)
```
//JWT
        const payload = {sub: user.id, email: user.email};
        const acces_token = await this.jwtService.signAsync(payload)
        return {
            acces_token
        }
```
-[x] importamos en el auth.module.ts (revisar la documentacion)

### Paso 2:
-[x] instalar los guards (el ultimo paramettro "auth" es la ruta por ejemplo podria ser modules/auth)
```
pnpm exec nest generate guard auth
```

