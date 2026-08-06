import React, { useState } from 'react';
import { PRODUCTS_CATALOG } from '../data/productsData';
import { CartItem, ProductItem, TutorInfo } from '../types';
import { formatDeliveryOrderMessage, sendToWhatsAppAuto } from '../utils/whatsapp';
import { ShoppingCart, Plus, Minus, Trash2, Send, Truck, ShieldAlert, Check } from 'lucide-react';

export const DeliveryShop: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const [tutor, setTutor] = useState<TutorInfo>({
    name: '',
    phone: '',
    address: '',
    neighborhood: 'Catolé',
    city: 'Campina Grande',
    paymentMethod: 'pix',
  });

  const [orderSent, setOrderSent] = useState<boolean>(false);

  const categories = [
    { id: 'all', label: 'Todos os Produtos' },
    { id: 'racao', label: '🥣 Rações Super Premium' },
    { id: 'medicamento', label: '💊 Farmácia Veterinária' },
    { id: 'higiene', label: '🧼 Higiene & Estética' },
    { id: 'acessorio', label: '🦴 Acessórios & Brinquedos' },
  ];

  const filteredProducts = activeCategory === 'all'
    ? PRODUCTS_CATALOG
    : PRODUCTS_CATALOG.filter(p => p.category === activeCategory);

  const addToCart = (product: ProductItem) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev =>
      prev
        .map(item => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryFee = 10.00; // Taxa fixa para Campina Grande

  const handleSendOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert('Seu carrinho está vazio!');
      return;
    }
    if (!tutor.name || !tutor.phone || !tutor.address) {
      alert('Por favor, preencha os dados de nome, telefone e endereço para entrega.');
      return;
    }

    const msg = formatDeliveryOrderMessage(cart, tutor, deliveryFee);
    sendToWhatsAppAuto(msg);
    setOrderSent(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-teal-900 to-emerald-800 text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-center gap-6 shadow-xl">
        <div className="space-y-2 max-w-2xl">
          <span className="bg-emerald-400/20 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full border border-emerald-400/30">
            Delivery Ed Pet · Campina Grande
          </span>
          <h2 className="text-2xl sm:text-4xl font-black">
            Farmácia Veterinária & Delivery de Ração
          </h2>
          <p className="text-slate-200 text-xs sm:text-sm">
            Entregamos rações super premium, vermífugos, medicamentos prescritos e acessórios direto na sua casa no Catolé e bairros vizinhos.
          </p>
        </div>

        <button
          onClick={() => setIsCartOpen(!isCartOpen)}
          className="bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black px-6 py-3.5 rounded-2xl shadow-lg flex items-center gap-3 shrink-0 transition"
        >
          <ShoppingCart className="w-5 h-5" />
          <span>Meu Carrinho ({cart.reduce((a, b) => a + b.quantity, 0)})</span>
        </button>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveCategory(c.id)}
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition ${
              activeCategory === c.id
                ? 'bg-emerald-700 text-white shadow-md'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Main Grid & Drawer Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Products Grid */}
        <div className={isCartOpen ? 'lg:col-span-8' : 'lg:col-span-12'}>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-3xl p-5 border border-slate-200 hover:border-emerald-300 shadow-xs transition flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <span className="text-2xl">
                      {product.category === 'racao' ? '🥣' :
                       product.category === 'medicamento' ? '💊' :
                       product.category === 'higiene' ? '🧼' : '🦴'}
                    </span>
                    {product.badge && (
                      <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                        {product.badge}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">{product.name}</h3>
                    <p className="text-xs text-slate-500 mt-1">{product.description}</p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-base font-black text-emerald-800">
                    R$ {product.price.toFixed(2).replace('.', ',')}
                  </span>
                  <button
                    onClick={() => addToCart(product)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition flex items-center gap-1 shadow-xs"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Adicionar</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cart Drawer / Side Column */}
        {isCartOpen && (
          <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-xl space-y-6 h-fit sticky top-24">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-emerald-600" />
                <span>Carrinho de Delivery</span>
              </h3>
              <button
                onClick={() => setIsCartOpen(false)}
                className="text-xs text-slate-400 hover:text-slate-700"
              >
                Fechar ✕
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-6">
                Seu carrinho está vazio. Adicione produtos de ração ou farmácia!
              </p>
            ) : (
              <form onSubmit={handleSendOrder} className="space-y-5">
                {/* Cart Items List */}
                <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                  {cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex items-center justify-between text-xs border-b border-slate-100 pb-2"
                    >
                      <div className="pr-2">
                        <p className="font-bold text-slate-800 line-clamp-1">{item.product.name}</p>
                        <p className="text-emerald-700 font-semibold">
                          R$ {item.product.price.toFixed(2).replace('.', ',')}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.product.id, -1)}
                          className="w-6 h-6 rounded-lg bg-slate-100 text-slate-700 font-bold hover:bg-slate-200"
                        >
                          -
                        </button>
                        <span className="font-bold text-slate-800">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.product.id, 1)}
                          className="w-6 h-6 rounded-lg bg-slate-100 text-slate-700 font-bold hover:bg-slate-200"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Delivery Form Fields */}
                <div className="space-y-3 pt-2 border-t border-slate-100 text-xs">
                  <h4 className="font-bold text-slate-800">Dados para Entrega em CG:</h4>
                  <div>
                    <input
                      type="text"
                      placeholder="Seu Nome completo *"
                      value={tutor.name}
                      onChange={(e) => setTutor({ ...tutor, name: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300"
                      required
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      placeholder="Seu WhatsApp (83) 9... *"
                      value={tutor.phone}
                      onChange={(e) => setTutor({ ...tutor, phone: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300"
                      required
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="Endereço com número *"
                      value={tutor.address}
                      onChange={(e) => setTutor({ ...tutor, address: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300"
                      required
                    />
                  </div>
                </div>

                {/* Subtotal & Delivery Fee */}
                <div className="bg-slate-50 p-4 rounded-2xl space-y-2 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal Produtos:</span>
                    <span>R$ {cartTotal.toFixed(2).replace('.', ',')}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Taxa Motoboy (CG):</span>
                    <span>R$ {deliveryFee.toFixed(2).replace('.', ',')}</span>
                  </div>
                  <div className="flex justify-between text-sm font-black text-emerald-800 pt-2 border-t border-slate-200">
                    <span>Total Pedido:</span>
                    <span>R$ {(cartTotal + deliveryFee).toFixed(2).replace('.', ',')}</span>
                  </div>
                </div>

                {/* Submit to WhatsApp Button */}
                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-3.5 rounded-2xl shadow-md transition flex items-center justify-center gap-2 text-sm"
                >
                  <Send className="w-4 h-4" />
                  <span>Pedir pelo WhatsApp (83) 98201-0112</span>
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
