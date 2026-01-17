import { useState } from 'react';
import { Package, AlertTriangle, Plus, Minus, Edit2, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '../ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '../ui/dialog';
import { Label } from '../ui/label';
import { toast } from 'sonner@2.0.3';

interface Product {
  id: number;
  name: string;
  category: string;
  stock: number;
  minStock: number;
  price: number;
  cost: number;
}

const initialProducts: Product[] = [
  { id: 1, name: 'Shampoo Premium Gold', category: 'Shampoo', stock: 15, minStock: 10, price: 89.90, cost: 45.00 },
  { id: 2, name: 'Condicionador Luxury', category: 'Condicionador', stock: 20, minStock: 10, price: 79.90, cost: 40.00 },
  { id: 3, name: 'Máscara Hidratação Profunda', category: 'Tratamento', stock: 8, minStock: 10, price: 129.90, cost: 65.00 },
  { id: 4, name: 'Óleo Reparador', category: 'Finalizador', stock: 12, minStock: 10, price: 99.90, cost: 50.00 },
  { id: 5, name: 'Spray Protetor Térmico', category: 'Finalizador', stock: 25, minStock: 15, price: 69.90, cost: 35.00 },
  { id: 6, name: 'Kit Reconstrução Capilar', category: 'Tratamento', stock: 5, minStock: 8, price: 249.90, cost: 125.00 },
  { id: 7, name: 'Tinta Profissional Loiro', category: 'Coloração', stock: 3, minStock: 5, price: 85.00, cost: 42.50 },
  { id: 8, name: 'Tinta Profissional Castanho', category: 'Coloração', stock: 6, minStock: 5, price: 85.00, cost: 42.50 },
];

export default function InventoryManagement() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [newQuantity, setNewQuantity] = useState(0);

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const lowStockProducts = products.filter(p => p.stock <= p.minStock);
  const totalInventoryValue = products.reduce((sum, p) => sum + (p.stock * p.cost), 0);

  const handleUpdateStock = (productId: number, change: number) => {
    setProducts(products.map(p => 
      p.id === productId ? { ...p, stock: Math.max(0, p.stock + change) } : p
    ));
    toast.success('Estoque atualizado com sucesso!');
  };

  const handleSaveEdit = () => {
    if (editingProduct) {
      setProducts(products.map(p => 
        p.id === editingProduct.id ? { ...p, stock: newQuantity } : p
      ));
      toast.success('Estoque atualizado com sucesso!');
      setEditingProduct(null);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl text-primary mb-2">Gestão de Estoque</h1>
        <p className="text-muted-foreground">Controle completo do inventário de produtos</p>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-card to-muted border-secondary/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-muted-foreground">Total de Produtos</CardTitle>
            <Package className="w-5 h-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-primary">{products.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Categorias ativas</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-card to-muted border-destructive/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-muted-foreground">Alerta de Reposição</CardTitle>
            <AlertTriangle className="w-5 h-5 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-destructive">{lowStockProducts.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Produtos abaixo do mínimo</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-card to-muted border-secondary/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-muted-foreground">Valor em Estoque</CardTitle>
            <Package className="w-5 h-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-primary">R$ {totalInventoryValue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground mt-1">Valor total do inventário</p>
          </CardContent>
        </Card>
      </div>

      {/* Low Stock Alert */}
      {lowStockProducts.length > 0 && (
        <Card className="bg-destructive/10 border-destructive/30">
          <CardHeader>
            <CardTitle className="text-destructive flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              Produtos com Estoque Baixo
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {lowStockProducts.map(product => (
                <Badge 
                  key={product.id}
                  className="bg-destructive/20 text-destructive border-destructive/30"
                >
                  {product.name} ({product.stock} unidades)
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
        <Input
          type="text"
          placeholder="Buscar produtos..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 bg-input border-secondary/30"
        />
      </div>

      {/* Products Table */}
      <Card className="bg-card border-secondary/30">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-secondary/30 hover:bg-muted/50">
                  <TableHead className="text-secondary">Produto</TableHead>
                  <TableHead className="text-secondary">Categoria</TableHead>
                  <TableHead className="text-secondary text-center">Estoque</TableHead>
                  <TableHead className="text-secondary text-center">Estoque Mínimo</TableHead>
                  <TableHead className="text-secondary text-right">Custo Unit.</TableHead>
                  <TableHead className="text-secondary text-right">Preço Venda</TableHead>
                  <TableHead className="text-secondary text-right">Valor Total</TableHead>
                  <TableHead className="text-secondary text-center">Status</TableHead>
                  <TableHead className="text-secondary text-center">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.map(product => {
                  const needsRestock = product.stock <= product.minStock;
                  const totalValue = product.stock * product.cost;
                  
                  return (
                    <TableRow 
                      key={product.id}
                      className={`border-secondary/30 hover:bg-muted/50 ${needsRestock ? 'bg-destructive/5' : ''}`}
                    >
                      <TableCell className="text-foreground">{product.name}</TableCell>
                      <TableCell className="text-muted-foreground">{product.category}</TableCell>
                      <TableCell className="text-center">
                        <span className={`${needsRestock ? 'text-destructive' : 'text-foreground'}`}>
                          {product.stock}
                        </span>
                      </TableCell>
                      <TableCell className="text-center text-muted-foreground">{product.minStock}</TableCell>
                      <TableCell className="text-right text-muted-foreground">R$ {product.cost.toFixed(2)}</TableCell>
                      <TableCell className="text-right text-primary">R$ {product.price.toFixed(2)}</TableCell>
                      <TableCell className="text-right text-foreground">R$ {totalValue.toFixed(2)}</TableCell>
                      <TableCell className="text-center">
                        {needsRestock ? (
                          <Badge className="bg-destructive/20 text-destructive border-destructive/30">
                            <AlertTriangle className="w-3 h-3 mr-1" />
                            Repor
                          </Badge>
                        ) : (
                          <Badge className="bg-green-500/20 text-green-500 border-green-500/30">
                            OK
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-center gap-1">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleUpdateStock(product.id, -1)}
                            className="border-secondary/30 h-8 w-8 p-0"
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  setEditingProduct(product);
                                  setNewQuantity(product.stock);
                                }}
                                className="border-secondary/30 h-8 w-8 p-0"
                              >
                                <Edit2 className="w-3 h-3" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="bg-card border-secondary">
                              <DialogHeader>
                                <DialogTitle className="text-primary">Editar Estoque</DialogTitle>
                                <DialogDescription className="text-sm text-muted-foreground">Atualize a quantidade de estoque para o produto selecionado.</DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div>
                                  <Label className="text-foreground">{product.name}</Label>
                                  <p className="text-sm text-muted-foreground">Estoque atual: {product.stock}</p>
                                </div>
                                <div>
                                  <Label htmlFor="quantity" className="text-foreground">Nova Quantidade</Label>
                                  <Input
                                    id="quantity"
                                    type="number"
                                    value={newQuantity}
                                    onChange={(e) => setNewQuantity(parseInt(e.target.value) || 0)}
                                    className="bg-input border-secondary/30"
                                  />
                                </div>
                                <Button
                                  onClick={handleSaveEdit}
                                  className="w-full bg-primary text-black hover:bg-secondary"
                                >
                                  Salvar
                                </Button>
                              </div>
                            </DialogContent>
                          </Dialog>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleUpdateStock(product.id, 1)}
                            className="border-secondary/30 h-8 w-8 p-0"
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}