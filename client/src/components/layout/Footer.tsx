import { Link } from "wouter";
import { Mail, Phone, MapPin } from "lucide-react";
import { APP_TITLE } from "@/const";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold mb-4">{APP_TITLE}</h3>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Promovendo a literatura feminina e valorizando as vozes das
              mulheres escritoras do Paraná desde 1970.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/cadeiras">
                  <span className="text-sm text-primary-foreground/80 hover:text-primary-foreground cursor-pointer transition-colors">
                    Cadeiras
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/presidentes">
                  <span className="text-sm text-primary-foreground/80 hover:text-primary-foreground cursor-pointer transition-colors">
                    Presidentes
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/patronas">
                  <span className="text-sm text-primary-foreground/80 hover:text-primary-foreground cursor-pointer transition-colors">
                    Patronas
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/contato">
                  <span className="text-sm text-primary-foreground/80 hover:text-primary-foreground cursor-pointer transition-colors">
                    Contato
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contato</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Mail size={18} className="mt-0.5 flex-shrink-0" />
                <span className="text-sm text-primary-foreground/80">
                  contato@aflp.org.br
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Phone size={18} className="mt-0.5 flex-shrink-0" />
                <span className="text-sm text-primary-foreground/80">
                  (41) 3333-0000
                </span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={18} className="mt-0.5 flex-shrink-0" />
                <span className="text-sm text-primary-foreground/80">
                  Curitiba, Paraná - Brasil
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-sm text-primary-foreground/70">
            © {currentYear} {APP_TITLE}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
