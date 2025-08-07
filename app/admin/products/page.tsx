"use client";
import { Button } from "@/components/ui/button";
import React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useQuery } from "@tanstack/react-query";
import { fetchAllProducts } from "@/services/products.service";
import { Product } from "@/types/product.types";
const Products = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["products"],
    queryFn: fetchAllProducts,
    staleTime: 5000,
  });

  return isLoading ? (
    <div>Loading...</div>
  ) : (
    <div>
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">All Products</h1>
        <Button>Add Product</Button>
      </div>

      <div>
        <Table>
          <TableCaption>A list of your recent invoices.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">SN</TableHead>
              <TableHead>Product name</TableHead>
              <TableHead>price</TableHead>
              <TableHead className="text-right">category</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((product: Product, index: number) => (
              <TableRow key={product._id}>
                <TableCell className="font-medium">{index + 1}</TableCell>
                <TableCell>{product.name}</TableCell>
                <TableCell>{product.price}</TableCell>
                <TableCell className="text-right">{product.category}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Products;
