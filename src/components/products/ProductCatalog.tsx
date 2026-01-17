import { useState } from 'react';
import { ShoppingCart, Search, Filter } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { toast } from 'sonner@2.0.3';
import { useAppContext } from '../../App';

const products = [
  { 
    id: 1, 
    name: 'Shampoo Premium Gold', 
    category: 'Shampoo', 
    price: 89.90, 
    image: 'https://images.unsplash.com/photo-1758788390320-16e1f280cf49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwaGFpciUyMHByb2R1Y3RzJTIwY29zbWV0aWNzfGVufDF8fHx8MTc2NjM0NjI2M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    stock: 15 
  },
  { 
    id: 2, 
    name: 'Condicionador Luxury', 
    category: 'Condicionador', 
    price: 79.90, 
    image: 'https://images.unsplash.com/photo-1758788390320-16e1f280cf49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwaGFpciUyMHByb2R1Y3RzJTIwY29zbWV0aWNzfGVufDF8fHx8MTc2NjM0NjI2M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    stock: 20 
  },
  { 
    id: 3, 
    name: 'Máscara Hidratação Profunda', 
    category: 'Tratamento', 
    price: 129.90, 
    image: 'https://images.unsplash.com/photo-1758788390320-16e1f280cf49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwaGFpciUyMHByb2R1Y3RzJTIwY29zbWV0aWNzfGVufDF8fHx8MTc2NjM0NjI2M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    stock: 8 
  },
  { 
    id: 4, 
    name: 'Óleo Reparador', 
    category: 'Finalizador', 
    price: 99.90, 
    image: 'https://images.unsplash.com/photo-1758788390320-16e1f280cf49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwaGFpciUyMHByb2R1Y3RzJTIwY29zbWV0aWNzfGVufDF8fHx8MTc2NjM0NjI2M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    stock: 12 
  },
  { 
    id: 5, 
    name: 'Spray Protetor Térmico', 
    category: 'Finalizador', 
    price: 69.90, 
    image: 'https://images.unsplash.com/photo-1758788390320-16e1f280cf49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwaGFpciUyMHByb2R1Y3RzJTIwY29zbWV0aWNzfGVufDF8fHx8MTc2NjM0NjI2M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    stock: 25 
  },
  { 
    id: 6, 
    name: 'Kit Reconstrução Capilar', 
    category: 'Tratamento', 
    price: 249.90, 
    image: 'https://images.unsplash.com/photo-1758788390320-16e1f280cf49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwaGFpciUyMHByb2R1Y3RzJTIwY29zbWV0aWNzfGVufDF8fHx8MTc2NjM0NjI2M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    stock: 5 
  },
];

const categories = ['Todos', 'Shampoo', 'Condicionador', 'Tratamento', 'Finalizador'];

export default function ProductCatalog() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchTerm, setSearchTerm] = useState('');
  const { addToCart } = useAppContext();

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'Todos' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (product: typeof products[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image
    });
    toast.success(`${product.name} adicionado ao carrinho!`);
  };

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 w-full md:max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <Input
            type="text"
            placeholder="Buscar produtos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-input border-secondary/30 text-foreground"
          />
        </div>
        
        <div className="flex gap-2 flex-wrap">
          <Filter className="w-5 h-5 text-primary my-auto" />
          {categories.map(category => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category ? 
                'bg-primary text-black hover:bg-secondary' : 
                'border-secondary/30 text-foreground hover:border-primary'
              }
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Cart Badge */}
      {filteredProducts.length > 0 && (
        <div className="flex justify-end">
          <Badge className="bg-primary text-black px-4 py-2">
            <ShoppingCart className="w-4 h-4 mr-2" />
            {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'itens'} no carrinho
          </Badge>
        </div>
      )}

      {/* Products Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map(product => (
          <div 
            key={product.id}
            className="bg-card border border-secondary/30 rounded-lg overflow-hidden hover:border-primary transition-all group"
          >
            <div className="aspect-square bg-muted relative overflow-hidden">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              {product.stock < 10 && (
                <Badge className="absolute top-2 right-2 bg-destructive text-white">
                  Estoque Baixo
                </Badge>
              )}
            </div>
            <div className="p-4">
              <Badge className="mb-2 bg-secondary/20 text-secondary border-secondary/30">
                {product.category}
              </Badge>
              <h3 className="text-lg mb-2 text-foreground">{product.name}</h3>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-2xl text-primary">R$ {product.price.toFixed(2)}</p>
                  <p className="text-xs text-muted-foreground">Estoque: {product.stock} unidades</p>
                </div>
                <Button
                  onClick={() => handleAddToCart(product)}
                  className="bg-primary text-black hover:bg-secondary"
                  size="sm"
                >
                  <ShoppingCart className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">Nenhum produto encontrado</p>
        </div>
      )}
    </div>
  );
}