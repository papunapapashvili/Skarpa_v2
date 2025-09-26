import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Fetch all JSON data files from the data folder
    const [
      dressupData,
      icrshopData,
      mihouseData,
      ronikoData,
      superstoreData
    ] = await Promise.all([
      import('../../../data/dressup_products.json'),
      import('../../../data/icrshop_products.json'),
      import('../../../data/mihouse_products.json'),
      import('../../../data/roniko_products.json'),
      import('../../../data/superstore_products.json')
    ]);

    // Merge all products from different sources
    const allProducts = [
      ...dressupData.products,
      ...icrshopData.products,
      ...mihouseData.products,
      ...ronikoData.products,
      ...superstoreData.products
    ].map(product => ({
      ...product,
      stock: product.stock === null ? undefined : product.stock
    }));

    const metadata = {
      totalProducts: allProducts.length,
      sources: ['Dressup.ge', 'ICRShop.ge', 'Mihouse.ge', 'Roniko.ge', 'Superstore.ge'],
      createdAt: new Date().toISOString(),
      version: '1.0'
    };

    return NextResponse.json({
      success: true,
      products: allProducts,
      metadata
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}
