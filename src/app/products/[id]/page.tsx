import React from 'react';
import { PRODUCTS } from '../../../data/products';
import ProductDetailClient from '../../../components/ProductDetailClient';

interface PageProps {
  params: {
    id: string;
  };
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    id: String(product.id),
  }));
}

export default function ProductPage({ params }: PageProps) {
  const safeId = params?.id || '';
  return <ProductDetailClient id={safeId} />;
}
