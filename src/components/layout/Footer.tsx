import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Rezy
            </h3>
            <p className="mt-4 text-gray-400">
              Votre plateforme immobilière nouvelle génération avec expertise, valorisation et technologies innovantes.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/valuation" className="hover:text-white transition">Estimation</Link></li>
              <li><Link href="/solvency" className="hover:text-white transition">Solvabilité</Link></li>
              <li><Link href="/virtual-tour" className="hover:text-white transition">Visite 360°</Link></li>
              <li><Link href="/ai-staging" className="hover:text-white transition">Aménagement IA</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Ressources</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/properties" className="hover:text-white transition">Rechercher un bien</Link></li>
              <li><Link href="/publish" className="hover:text-white transition">Publier une annonce</Link></li>
              <li><Link href="/guides" className="hover:text-white transition">Guides immobiliers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>contact@rezy.com</li>
              <li>+33 1 23 45 67 89</li>
              <li>Paris, France</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Rezy. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
