import { Link } from "wouter";
import { Mail, Phone, Linkedin } from "lucide-react";

interface MemberCardProps {
  id: string;
  nome: string;
  foto: string;
  patrona?: string;
  anoPosse?: number;
  numero?: number;
  linkPrefix: string;
  showDetails?: boolean;
}

export default function MemberCard({
  id,
  nome,
  foto,
  patrona,
  anoPosse,
  numero,
  linkPrefix,
  showDetails = true,
}: MemberCardProps) {
  return (
    <Link href={`${linkPrefix}/${id}`}>
      <div className="group relative bg-card rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer border border-border">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-muted">
          <img
            src={foto}
            alt={nome}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            loading="lazy"
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Number Badge */}
          {numero && (
            <div className="absolute top-3 right-3 w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold text-sm shadow-lg">
              {numero}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="text-lg font-bold text-card-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {nome}
          </h3>
          
          {showDetails && (
            <div className="space-y-1 text-sm text-muted-foreground">
              {patrona && (
                <p className="flex items-center gap-1">
                  <span className="font-medium">Patrona:</span> {patrona}
                </p>
              )}
              {anoPosse && (
                <p className="flex items-center gap-1">
                  <span className="font-medium">Posse:</span> {anoPosse}
                </p>
              )}
            </div>
          )}

          {/* Hover Action */}
          <div className="mt-4 flex items-center gap-2 text-primary font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span>Ver detalhes</span>
            <span className="transform translate-x-0 group-hover:translate-x-1 transition-transform">
              →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
