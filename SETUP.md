# Configuración de Supabase y Prisma

Este proyecto está configurado para usar **Supabase** como base de datos y **Prisma ORM** para la gestión de datos.

## Pasos para configurar Supabase

### 1. Crear un proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com) y crea una cuenta (si no tienes una)
2. Crea un nuevo proyecto
3. Espera a que se complete la configuración (puede tardar unos minutos)

### 2. Obtener las credenciales

Una vez que tu proyecto esté listo, necesitas obtener:

#### Database URL (para Prisma)
1. Ve a **Settings** > **Database**
2. Busca la sección **Connection string**
3. Selecciona **URI** y copia la URL
4. Reemplaza `[YOUR-PASSWORD]` con la contraseña de tu base de datos (la que configuraste al crear el proyecto)

#### API Keys (para Supabase Client)
1. Ve a **Settings** > **API**
2. Copia los siguientes valores:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** key → `SUPABASE_SERVICE_ROLE_KEY` (⚠️ Mantén esto secreto, solo para servidor)

### 3. Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto con el siguiente contenido:

```env
# Supabase Database URL
DATABASE_URL="postgresql://postgres:[TU-CONTRASEÑA]@db.[TU-PROJECT-REF].supabase.co:5432/postgres"

# Supabase API Keys
NEXT_PUBLIC_SUPABASE_URL="https://[TU-PROJECT-REF].supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="[TU-ANON-KEY]"
SUPABASE_SERVICE_ROLE_KEY="[TU-SERVICE-ROLE-KEY]"
```

Reemplaza los valores entre corchetes con tus credenciales reales.

### 4. Generar el cliente de Prisma

Una vez configurado el `.env`, ejecuta:

```bash
npm run db:generate
```

Esto generará el cliente de Prisma basado en tu schema.

## Uso de Prisma

### Crear modelos

Edita el archivo `prisma/schema.prisma` para definir tus modelos. Por ejemplo:

```prisma
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

### Aplicar cambios a la base de datos

Tienes dos opciones:

**Opción 1: Push (desarrollo rápido)**
```bash
npm run db:push
```
Sincroniza el schema con la base de datos sin crear migraciones.

**Opción 2: Migrations (producción recomendado)**
```bash
npm run db:migrate
```
Crea una migración y la aplica a la base de datos.

### Usar Prisma en tu código

```typescript
import { prisma } from "@/lib/prisma";

// Ejemplo: crear un usuario
const user = await prisma.user.create({
  data: {
    email: "usuario@example.com",
    name: "Juan",
  },
});

// Ejemplo: leer usuarios
const users = await prisma.user.findMany();
```

## Uso de Supabase Client

### En el cliente (browser)

```typescript
import { supabase } from "@/lib/supabase";

// Ejemplo: autenticación
const { data, error } = await supabase.auth.signUp({
  email: "usuario@example.com",
  password: "password123",
});
```

### En el servidor

```typescript
import { createServerClient } from "@/lib/supabase";

const supabase = createServerClient();

// Operaciones del servidor con permisos completos
```

## Scripts disponibles

- `npm run db:generate` - Genera el cliente de Prisma
- `npm run db:push` - Sincroniza schema con la base de datos (sin migraciones)
- `npm run db:migrate` - Crea y aplica migraciones
- `npm run db:studio` - Abre Prisma Studio (interfaz visual para la base de datos)

## Recursos útiles

- [Documentación de Prisma](https://www.prisma.io/docs)
- [Documentación de Supabase](https://supabase.com/docs)
- [Guía de Prisma con Supabase](https://supabase.com/docs/guides/integrations/prisma)

