import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().min(1, "Description is required"),
  price: z.preprocess(
    (val) => Number(val),
    z.number().min(1, "Price must be at least 1")
  ),
  category: z.string().min(1, "Category is required"),
  images: z.any(),
});

export type ProductFormValues = z.infer<typeof productSchema>;
