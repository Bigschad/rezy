'use client';

import { useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

const mockProperties = [
  {
    id: '1',
    title: 'Appartement lumineux - Marais',
    price: 450000,
    surface: 65,
    rooms: 3,
    bedrooms: 2,
    city: 'Paris 4ème',
    type: 'apartment',
    transactionType: 'sale',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400',
    features: ['Balcon', 'Parquet', 'Cave'],
  },
  {
    id: '2',
    title: 'Studio rénové - Bastille',
    price: 850,
    surface: 28,
    rooms: 1,
    bedrooms: 0,
    city: 'Paris 11ème',
    type: 'studio',
    transactionType: 'rent',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400',
    features: ['Meublé', 'Cuisine équipée'],
  },
  {
    id: '3',
    title: 'Maison avec jardin',
    price: 680000,
    surface: 150,
    rooms: 6,
    bedrooms: 4,
    city: 'Vincennes',
    type: 'house',
    transactionType: 'sale',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400',
    features: ['Jardin', 'Garage', 'Terrasse'],
  },
  {
    id: '4',
    title: 'Loft industriel',
    price: 1800,
    surface: 90,
    rooms: 3,
    bedrooms: 2,
    city: 'Montreuil',
    type: 'loft',
    transactionType: 'rent',
    image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=400',
    features: ['Hauteur sous plafond', 'Parking'],
  },
  {
    id: '5',
    title: 'T4 vue Seine',
    price: 720000,
    surface: 95,
    rooms: 4,
    bedrooms: 3,
    city: 'Boulogne',
    type: 'apartment',
    transactionType: 'sale',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400',
    features: ['Vue dégagée', 'Gardien', 'Ascenseur'],
  },
  {
    id: '6',
    title: 'Duplex moderne',
    price: 1450,
    surface: 75,
    rooms: 4,
    bedrooms: 2,
    city: 'Paris 15ème',
    type: 'apartment',
    transactionType: 'rent',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400',
    features: ['Terrasse', 'Climatisation'],
  },
];

export default function PropertiesPage() {
  const [transactionFilter, setTransactionFilter] = useState<'all' | 'sale' | 'rent'>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');

  const filteredProperties = mockProperties.filter((property) => {
    if (transactionFilter !== 'all' && property.transactionType !== transactionFilter) return false;
    if (typeFilter !== 'all' && property.type !== typeFilter) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Nos Biens Immobiliers</h1>
          <p className="text-xl text-gray-600">
            Trouvez le bien idéal parmi notre sélection
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="flex flex-wrap gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Transaction</label>
              <select
                value={transactionFilter}
                onChange={(e) => setTransactionFilter(e.target.value as 'all' | 'sale' | 'rent')}
                className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Tous</option>
                <option value="sale">Achat</option>
                <option value="rent">Location</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Type de bien</label>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Tous</option>
                <option value="apartment">Appartement</option>
                <option value="house">Maison</option>
                <option value="studio">Studio</option>
                <option value="loft">Loft</option>
              </select>
            </div>
          </div>
        </div>

        {/* Properties Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property) => (
            <Card key={property.id} hover className="overflow-hidden">
              <div
                className="h-48 bg-cover bg-center"
                style={{ backgroundImage: `url(${property.image})` }}
              >
                <div className="p-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    property.transactionType === 'sale'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {property.transactionType === 'sale' ? 'À vendre' : 'À louer'}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{property.title}</h3>
                <p className="text-gray-600 mb-2">{property.city}</p>
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <span>{property.surface} m²</span>
                  <span>{property.rooms} pièces</span>
                  <span>{property.bedrooms} ch.</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {property.features.slice(0, 3).map((feature) => (
                    <span key={feature} className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                      {feature}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-blue-600">
                    {property.transactionType === 'sale'
                      ? `${property.price.toLocaleString()} €`
                      : `${property.price.toLocaleString()} €/mois`
                    }
                  </span>
                  <Button size="sm">Voir</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredProperties.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Aucun bien ne correspond à vos critères</p>
          </div>
        )}
      </div>
    </div>
  );
}
