
// Mock data for demonstration when GraphQL is not available
export const mockProducts = [
  {
    id: '1',
    name: 'Витамин D3 2000 МЕ',
    shortDescription: 'Высококачественный витамин D3 для поддержания иммунитета и здоровья костей',
    description: 'Премиальный витамин D3 в удобной форме капсул. Способствует усвоению кальция, поддерживает иммунную систему и общее самочувствие.',
    price: '45000',
    regularPrice: '50000',
    onSale: true,
    stockStatus: 'IN_STOCK',
    stockQuantity: 25,
    images: {
      nodes: [
        {
          sourceUrl: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=400&fit=crop',
          altText: 'Витамин D3'
        }
      ]
    },
    categories: {
      nodes: [
        { id: '1', name: 'Витамины' }
      ]
    }
  },
  {
    id: '2',
    name: 'Омега-3 Premium',
    shortDescription: 'Концентрированные омега-3 жирные кислоты для здоровья сердца и мозга',
    description: 'Высококачественные омега-3 жирные кислоты из морских источников. Поддерживают сердечно-сосудистую систему и когнитивные функции.',
    price: '75000',
    regularPrice: '80000',
    onSale: true,
    stockStatus: 'IN_STOCK',
    stockQuantity: 18,
    images: {
      nodes: [
        {
          sourceUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop',
          altText: 'Омега-3'
        }
      ]
    },
    categories: {
      nodes: [
        { id: '2', name: 'Омега-3' }
      ]
    }
  },
  {
    id: '3',
    name: 'Магний + B6',
    shortDescription: 'Комплекс магния и витамина B6 для снятия стресса и улучшения сна',
    description: 'Сбалансированная формула магния и витамина B6. Помогает справиться со стрессом, улучшает качество сна и поддерживает нервную систему.',
    price: '35000',
    regularPrice: '35000',
    onSale: false,
    stockStatus: 'IN_STOCK',
    stockQuantity: 32,
    images: {
      nodes: [
        {
          sourceUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop',
          altText: 'Магний + B6'
        }
      ]
    },
    categories: {
      nodes: [
        { id: '3', name: 'Минералы' }
      ]
    }
  },
  {
    id: '4',
    name: 'Витамин C 1000 мг',
    shortDescription: 'Мощный антиоксидант для укрепления иммунитета и защиты от свободных радикалов',
    description: 'Высокодозированный витамин C с пролонгированным действием. Укрепляет иммунную систему, способствует выработке коллагена и защищает от окислительного стресса.',
    price: '28000',
    regularPrice: '32000',
    onSale: true,
    stockStatus: 'IN_STOCK',
    stockQuantity: 45,
    images: {
      nodes: [
        {
          sourceUrl: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=400&fit=crop',
          altText: 'Витамин C'
        }
      ]
    },
    categories: {
      nodes: [
        { id: '1', name: 'Витамины' }
      ]
    }
  },
  {
    id: '5',
    name: 'Коллаген + Гиалуроновая кислота',
    shortDescription: 'Комплекс для красоты кожи, волос и ногтей',
    description: 'Премиальная формула коллагена и гиалуроновой кислоты. Поддерживает здоровье кожи, укрепляет волосы и ногти, способствует их росту.',
    price: '95000',
    regularPrice: '100000',
    onSale: true,
    stockStatus: 'IN_STOCK',
    stockQuantity: 12,
    images: {
      nodes: [
        {
          sourceUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop',
          altText: 'Коллаген'
        }
      ]
    },
    categories: {
      nodes: [
        { id: '4', name: 'Красота' }
      ]
    }
  },
  {
    id: '6',
    name: 'Пробиотики 50 млрд КОЕ',
    shortDescription: 'Высокоэффективные пробиотики для здоровья кишечника и иммунитета',
    description: 'Мощная формула пробиотиков с 50 миллиардами колониеобразующих единиц. Восстанавливает микрофлору кишечника, укрепляет иммунитет и улучшает пищеварение.',
    price: '65000',
    regularPrice: '70000',
    onSale: true,
    stockStatus: 'IN_STOCK',
    stockQuantity: 28,
    images: {
      nodes: [
        {
          sourceUrl: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=400&fit=crop',
          altText: 'Пробиотики'
        }
      ]
    },
    categories: {
      nodes: [
        { id: '5', name: 'Пробиотики' }
      ]
    }
  },
  {
    id: '7',
    name: 'Железо + Фолиевая кислота',
    shortDescription: 'Комплекс для профилактики анемии и поддержания энергии',
    description: 'Сбалансированная формула железа и фолиевой кислоты. Предотвращает развитие анемии, повышает уровень энергии и поддерживает кроветворение.',
    price: '42000',
    regularPrice: '45000',
    onSale: true,
    stockStatus: 'IN_STOCK',
    stockQuantity: 35,
    images: {
      nodes: [
        {
          sourceUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop',
          altText: 'Железо + Фолиевая кислота'
        }
      ]
    },
    categories: {
      nodes: [
        { id: '3', name: 'Минералы' }
      ]
    }
  },
  {
    id: '8',
    name: 'Коэнзим Q10 100 мг',
    shortDescription: 'Мощный антиоксидант для здоровья сердца и энергии',
    description: 'Высококачественный коэнзим Q10 в биодоступной форме. Поддерживает работу сердца, повышает уровень энергии и защищает от окислительного стресса.',
    price: '88000',
    regularPrice: '95000',
    onSale: true,
    stockStatus: 'IN_STOCK',
    stockQuantity: 15,
    images: {
      nodes: [
        {
          sourceUrl: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=400&fit=crop',
          altText: 'Коэнзим Q10'
        }
      ]
    },
    categories: {
      nodes: [
        { id: '6', name: 'Антиоксиданты' }
      ]
    }
  }
];

export const mockProductsResponse = {
  products: {
    edges: mockProducts.map(product => ({
      node: product
    }))
  }
};
