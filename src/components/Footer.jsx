import { Link } from 'react-router-dom'
import { Droplets, Zap, Car, Trash2, Shield, TreePine, Mail, Phone, MapPin } from 'lucide-react'
import { CATEGORIES } from '../data/news-data'

const categoryIcons = {
  water: Droplets,
  electricity: Zap,
  roads: Car,
  sanitation: Trash2,
  'public-safety': Shield,
  environment: TreePine,
}

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border mt-16 font-mono text-[10px] uppercase">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand - Блок стал более "инженерным" */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-foreground text-background font-black text-sm flex items-center justify-center">
                E
              </div>
              <div>
                <h3 className="font-black text-foreground text-xs tracking-tighter">E-KNOT CORE</h3>
                <p className="text-[8px] opacity-60">Infrastructure Monitor</p>
              </div>
            </div>
            <p className="opacity-50 leading-normal">
              Система мониторинга критических городских событий. Верификация данных: AI-агент.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-bold text-foreground mb-4 tracking-widest">Категории</h4>
            <ul className="space-y-2 opacity-70">
              {CATEGORIES.map((cat) => {
                const Icon = categoryIcons[cat.id]
                return (
                  <li key={cat.id}>
                    <Link to={`/?category=${cat.id}`} className="flex items-center gap-2 hover:text-primary transition-colors">
                      <Icon className="w-3 h-3" />
                      {cat.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Nav */}
          <div>
            <h4 className="font-bold text-foreground mb-4 tracking-widest">Система</h4>
            <ul className="space-y-2 opacity-70">
              <li><Link to="/" className="hover:text-primary">Dashboard</Link></li>
              <li><Link to="/?breaking=true" className="hover:text-primary">Alerts</Link></li>
              <li><Link to="/admin" className="hover:text-primary">Admin Console</Link></li>
              <li><a href="https://eknot.kz" className="hover:text-primary">Documentation</a></li>
            </ul>
          </div>

          {/* Contact - Минимализм */}
          <div>
            <h4 className="font-bold text-foreground mb-4 tracking-widest">Контакты</h4>
            <ul className="space-y-2 opacity-70">
              <li className="flex items-center gap-2"><Mail className="w-3 h-3" /> INFO@EKNOT.KZ</li>
              <li className="flex items-center gap-2"><Phone className="w-3 h-3" /> +7 (7172) 55-55-55</li>
              <li className="flex gap-2 leading-tight"><MapPin className="w-3 h-3 flex-shrink-0" /> ASTANA, ESIL DISTRICT</li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-border mt-12 pt-6 flex justify-between items-center opacity-40">
          <p>© {new Date().getFullYear()} E-KNOT SYSTEM</p>
          <p>RUNNING ON: {window.location.hostname}</p>
        </div>
      </div>
    </footer>
  )
}