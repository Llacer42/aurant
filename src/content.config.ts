
import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";


const proyectos = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/proyectos",
  }),
  schema: z.object({
    titulo: z.string(),
    descripcion: z.string(),
    concepto: z.string().optional(),
    imagen: z.string().optional(),
    galeria: z.array(z.string()).default([]),
    destacado: z.boolean().default(false),

    especificaciones: z.object({
      movimiento: z.string().optional(),
      caja: z.string().optional(),
      diametro: z.string().optional(),
      cristal: z.string().optional(),
      resistencia: z.string().optional(),
      correa: z.string().optional(),
    }).optional(),

    componentes: z.array(z.string()).default([]),
  }),
});


const diario = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/diario",
  }),
  schema: z.object({
    titulo: z.string(),
    descripcion: z.string(),
    fecha: z.coerce.date(),
    imagen: z.string().optional(),
    destacado: z.boolean().default(false),
    proyectos: z.array(z.string()).default([]),
  }),
});

export const collections = {
  proyectos,
  diario,
};
