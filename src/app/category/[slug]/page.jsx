import React from 'react'
import CategoryFeature from '@/components/features/category/CategoryFeature'


const page = async ({ params, searchParams }) => {
  
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;

  return (
    <div>
    
      <CategoryFeature params={resolvedParams} searchParams={resolvedSearchParams} />
    </div>
  )
}

export default page