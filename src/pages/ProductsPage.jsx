import { useQuery } from '@tanstack/react-query'
import ProductCard from '../components/ProductCard'

const fetchProducts = async () => {
  const res = await fetch('https://fakestoreapi.com' + '/products')
  if (!res.ok) throw new Error('Ошибка загрузки каталога')
  return res.json()
}

export default function ProductsPage() {
  const { data, isPending, isError } = useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
    refetchOnWindowFocus: false,
  })

  if (isPending) {
    return <div className="text-center py-20 text-lg text-slate-600">Загрузка товаров...</div>
  }

  if (isError) {
    return <div className="text-center py-20 text-lg text-red-600">Не удалось загрузить товары.</div>
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Каталог товаров</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {data.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
