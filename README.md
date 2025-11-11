# 🥗 MealFinder — Buscador de Recetas

## 📖 Descripción

**MealFinder** es una aplicación **frontend desarrollada con React + TypeScript** que permite explorar, buscar y filtrar recetas de comida por categorías utilizando **APIs públicas** del sitio [TheMealDB](https://www.themealdb.com/).

El objetivo principal de este proyecto es demostrar habilidades en desarrollo frontend moderno, manejo de estados, _custom hooks_, consumo de APIs REST y uso de librerías UI profesionales como **Chakra UI**.

---

## 🚀 Tecnologías utilizadas

- ⚛️ **React 18 + TypeScript**
- 💅 **Chakra UI** — componentes estilizados y responsivos
- 🌐 **Axios** — manejo de peticiones HTTP
- 🧩 **React Hook Form** — manejo del formulario de búsqueda
- 🎞️ **Framer Motion** — animaciones fluidas
- 🧠 **Vite** — entorno de desarrollo rápido

---

## 🧰 Funcionalidades principales

✅ Visualizar una lista de categorías de comidas (Beef, Chicken, Seafood, etc.)  
✅ Filtrar las recetas por categoría seleccionada  
✅ Buscar recetas por nombre  
✅ Ver detalles completos de una receta en un modal  
✅ Diseño limpio y responsive  
✅ Código estructurado con hooks personalizados (`useHttpData`, `useFetch`)

---

## ⚙️ Instalación y ejecución local

### 1️⃣ Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/react-app-mealfinder.git
cd react-app-mealfinder

```

2️⃣ Instalar dependencias

```bash
Copiar código
npm install

```

3️⃣ Ejecutar en modo desarrollo

```bash
Copiar código
npm run dev

```

El proyecto se abrirá normalmente en:

Copiar código
http://localhost:5173/
4️⃣ Generar build de producción

```bash
Copiar código
npm run build

```

🌎 APIs utilizadas
Este proyecto utiliza los endpoints públicos de TheMealDB:

Listar categorías:
https://www.themealdb.com/api/json/v1/1/list.php?c=list

Filtrar por categoría:
https://www.themealdb.com/api/json/v1/1/filter.php?c={CATEGORY}

Buscar por nombre:
https://www.themealdb.com/api/json/v1/1/search.php?s={MEAL_NAME}

Detalles de una receta:
https://www.themealdb.com/api/json/v1/1/lookup.php?i={MEAL_ID}

⚠️ Todas las APIs son públicas y no requieren autenticación.

🧑‍💻 Estructura general del proyecto
css
Copiar código
src/
├── components/
│ ├── Categories.tsx
│ ├── Header.tsx
│ ├── MainContent.tsx
│ ├── MealCard.tsx
│ ├── RecipeModal.tsx
│ ├── RecipeModalContent.tsx
│ ├── RecipeModalSkeleton.tsx
│ ├── SkeletonCard.tsx
│ └── SideNav.tsx
├── hooks/
│ ├── useHttpData.ts
│ └── useFetch.ts
├── types/
│ └── index.ts
├── App.tsx
└── main.tsx

🎯 Objetivo del proyecto
Este proyecto forma parte de mi portafolio personal como desarrollador frontend, demostrando:

Uso correcto de React con TypeScript

Aplicación de hooks personalizados

Consumo de APIs REST externas

Buenas prácticas de componentización y limpieza de código

UI profesional con Chakra UI y animaciones modernas

📸 Capturas
(Puedes agregar aquí imágenes de la interfaz o GIFs del funcionamiento)

![alt text](mainContent.png)

![alt text](mealCard.png)

👨‍💻 Autor
Jonathan Guamuch
📍 Guatemala
💼 Desarrollador Full Stack Junior — Java Spring Boot | React
📫 LinkedIn | GitHub
