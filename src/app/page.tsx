import Link from 'next/link';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

export default function Home() {
  const features = [
    {
      title: 'Estimation Immobilière',
      description: 'Obtenez une estimation précise de votre bien basée sur les données du marché local.',
      icon: '📊',
      href: '/valuation',
    },
    {
      title: 'Mise en Relation',
      description: 'Connectez propriétaires et locataires de manière simple et sécurisée.',
      icon: '🤝',
      href: '/properties',
    },
    {
      title: 'Étude de Solvabilité',
      description: 'Analysez la capacité financière des candidats locataires en quelques clics.',
      icon: '✅',
      href: '/solvency',
    },
    {
      title: 'Visite Virtuelle 360°',
      description: 'Explorez les biens en immersion totale depuis chez vous.',
      icon: '🔄',
      href: '/virtual-tour',
    },
    {
      title: 'Aménagement IA',
      description: 'Visualisez le potentiel de votre bien avec notre IA de home staging virtuel.',
      icon: '🎨',
      href: '/ai-staging',
    },
    {
      title: 'Expertise Professionnelle',
      description: 'Bénéficiez de conseils d\'experts pour vos projets immobiliers.',
      icon: '🏆',
      href: '/contact',
    },
  ];

  const stats = [
    { value: '10K+', label: 'Biens disponibles' },
    { value: '98%', label: 'Clients satisfaits' },
    { value: '5K+', label: 'Transactions réussies' },
    { value: '24h', label: 'Réponse moyenne' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              L&apos;immobilier réinventé avec <span className="text-yellow-300">Rezy</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Expertise, valorisation et technologies innovantes pour simplifier tous vos projets immobiliers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/properties">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                  Rechercher un bien
                </Button>
              </Link>
              <Link href="/valuation">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Estimer mon bien
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-600">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nos Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Une suite complète d&apos;outils pour répondre à tous vos besoins immobiliers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <Link key={feature.title} href={feature.href}>
                <Card hover className="p-6 h-full">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Prêt à commencer votre projet immobilier ?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Rejoignez des milliers d&apos;utilisateurs qui font confiance à Rezy pour leurs transactions immobilières.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              Contactez-nous
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
