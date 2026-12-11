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
    destacado: z.boolean().default(false),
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
    fecha: z.string(),
    proyectos: z.array(z.string()).default([]),
  }),
});

export const collections = {
  proyectos,
  diario,
};