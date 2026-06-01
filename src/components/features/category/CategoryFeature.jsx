import CategoryBreadcrumb from "./components/CategoryBreadcrumb";
import CategoryHeader from "./components/CategoryHeader";
import CategoryPagination from "./components/CategoryPagination";
import CategorySidebar from "./components/CategorySidebar";
import CategoryGrid from "./components/CategoryGrid"; 


import { products, categories } from "@/lib/data";

export default async function CategoryFeature({ params, searchParams }) {
  
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;
  
  
  const currentSlug = resolvedParams?.slug || resolvedParams?.SLUG || "";

  const category = categories.find(
    (c) => c.slug?.toLowerCase() === currentSlug?.toLowerCase()
  );

 
  const categoryProducts = products.filter((p) => {
   
    if (!currentSlug || currentSlug.toLowerCase() === "all") return true;
    

    return p.category?.toLowerCase() === currentSlug.toLowerCase();
  });

  const filteredProducts = resolvedSearchParams?.brand
    ? categoryProducts.filter(
        (p) => p.brand?.toLowerCase() === resolvedSearchParams.brand?.toLowerCase()
      )
    : categoryProducts;

  const finalProductsToShow = filteredProducts;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      {/* Breadcrumb Component */}
      <CategoryBreadcrumb categoryName={category?.name || "Products"} />

      <div className="flex gap-6">
        {/* Sidebar Component */}
        <CategorySidebar 
          categories={categories} 
          currentSlug={currentSlug} 
          searchParams={resolvedSearchParams} 
        />

        <div className="flex-1">
          {/* Header Component */}
          <CategoryHeader 
            resultsCount={finalProductsToShow.length} 
            categoryName={category?.name || "Baby Products"} 
          />

          {/* Products Grid or Empty State */}
          {finalProductsToShow.length > 0 ? (
            <CategoryGrid products={finalProductsToShow} />
          ) : (
            <div className="text-center py-16 border border-dashed rounded-2xl bg-gray-50/50 mt-4">
              <p className="text-sm font-semibold text-gray-500">
                No products found under "{category?.name || "this category"}".
              </p>
              <p className="text-xs text-gray-400 mt-1">
                We are constantly adding new items to our collections!
              </p>
            </div>
          )}

          {/* Pagination Component */}
          {finalProductsToShow.length > 0 && <CategoryPagination />}
        </div>
      </div>
    </div>
  );
}