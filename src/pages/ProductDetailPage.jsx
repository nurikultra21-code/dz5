import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'

const fetchProductById = async (id) => {
  const res = await fetch('https://fakestoreapi.com' + `/products/${id}`)
  if (!res.ok) throw new Error('Товар не найден')
  return res.json()
}

export default function ProductDetailPage() {
  const { id } = useParams()

  const { data: product, isPending, isError } = useQuery({
    queryKey: ['product', id],
    queryFn: () => fetchProductById(id),
    refetchOnWindowFocus: false,
  })

  if (isPending) {
    return <div className="text-center py-20 text-lg text-slate-600">Загрузка информации о товаре...</div>
  }

  if (isError) {
    return (
      <div className="text-center py-20">
        <p className="text-lg text-red-600 mb-4">Ошибка загрузки товара.</p>
        <Link to="/" className="text-indigo-600 hover:underline">
          ← Вернуться к списку товаров
        </Link>
      </div>
    )
  }

  return (
    <div>
      <Link
        to="/"
        className="inline-block mb-6 text-indigo-600 font-medium hover:text-indigo-800 transition"
      >
        ← Назад к списку товаров
      </Link>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="flex justify-center bg-white p-4 rounded-xl">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-96 object-contain"
          />
        </div>

        <div>
          <span className="inline-block bg-indigo-50 text-indigo-700 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
            {product.category}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
            {product.title}
          </h1>
          <p className="text-slate-600 leading-relaxed mb-6">
            {product.description}
          </p>

          <div className="flex items-center gap-6 border-t border-slate-100 pt-6">
            <span className="text-3xl font-bold text-slate-900">${product.price}</span>
            <div className="bg-amber-50 text-amber-700 px-3 py-1.5 rounded-lg text-sm font-medium">
              ★ {product.rating?.rate} ({product.rating?.count} отзывов)
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
