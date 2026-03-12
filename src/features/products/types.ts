import { z } from "zod";
import { ProductSchema } from "./productSchema";

export type Product = z.infer<typeof ProductSchema>;