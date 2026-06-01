import React from 'react';

import ProductFeature from '@/components/features/products/ProductFeature';


const Page = ({ params }) => {
  return (
    <div>
      <ProductFeature slug={params.slug} /> 
    </div>
  );
};

export default Page;