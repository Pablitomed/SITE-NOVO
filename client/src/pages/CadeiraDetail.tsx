import { useRoute, useLocation } from "wouter";
import { Mail, Phone, Linkedin, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Breadcrumb from "@/components/layout/Breadcrumb";
import cadeirasData from "@/data/cadeiras.json";

export default function CadeiraDetail() {
  const [, params] = useRoute("/cadeiras/:id");
  const [, navigate] = useLocation();
  
  const cadeira = cadeirasData.find((c) => c.id === params?.id);

  if (!cadeira) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 pt-24 pb-16">
          <div className="container text-center py-16">
            <h1 className="text-4xl font-bold mb-4">Cadeira não encontrada</h1>
            <p className="text-muted-foreground mb-8">
              A cadeira que você está procurando não existe.
            </p>
            <Button onClick={() => navigate("/cadeiras")}>
              Voltar para Cadeiras
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 pt-24 pb-16">
        <div className="container">
          <Breadcrumb
            items={[
              { label: "Cadeiras", href: "/cadeiras" },
              { label: cadeira.nome },
            ]}
          />

          {/* Back Button */}
          <Button
            variant="ghost"
            className="mb-6 gap-2"
            onClick={() => navigate("/cadeiras")}
          >
            <ArrowLeft size={18} />
            Voltar
          </Button>

          {/* Content Grid */}
          <div className="grid md:grid-cols-3 gap-12">
            {/* Left Column - Image */}
            <div className="md:col-span-1">
              <div className="sticky top-28">
                <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl mb-6">
                  <img
                    src={cadeira.foto}
                    alt={cadeira.nome}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 w-14 h-14 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold text-lg shadow-lg">
                    {cadeira.numero}
                  </div>
                </div>

                {/* Contact Info Card */}
                <div className="bg-card rounded-xl p-6 shadow-lg border border-border space-y-4">
                  <h3 className="font-bold text-lg mb-4">Informações de Contato</h3>
                  
                  {cadeira.email && (
                    <a
                      href={`mailto:${cadeira.email}`}
                      className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Mail size={18} className="flex-shrink-0" />
                      <span className="break-all">{cadeira.email}</span>
                    </a>
                  )}
                  
                  {cadeira.telefone && (
                    <a
                      href={`tel:${cadeira.telefone}`}
                      className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Phone size={18} className="flex-shrink-0" />
                      <span>{cadeira.telefone}</span>
                    </a>
                  )}
                  
                  {cadeira.linkedin && (
                    <a
                      href={cadeira.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Linkedin size={18} className="flex-shrink-0" />
                      <span>LinkedIn</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column - Details */}
            <div className="md:col-span-2 space-y-8">
              {/* Header */}
              <div>
                <h1 className="text-5xl font-bold mb-4">{cadeira.nome}</h1>
                <div className="flex flex-wrap gap-4 text-sm">
                  <div className="px-4 py-2 bg-primary/10 text-primary rounded-full font-medium">
                    Cadeira {cadeira.numero}
                  </div>
                  {cadeira.anoPosse && (
                    <div className="px-4 py-2 bg-muted text-muted-foreground rounded-full font-medium">
                      Posse em {cadeira.anoPosse}
                    </div>
                  )}
                </div>
              </div>

              {/* Patrona */}
              {cadeira.patrona && (
                <div className="bg-accent/10 rounded-xl p-6 border-l-4 border-accent">
                  <h3 className="text-sm font-semibold text-accent-foreground mb-1">
                    PATRONA
                  </h3>
                  <p className="text-2xl font-bold text-accent-foreground">
                    {cadeira.patrona}
                  </p>
                </div>
              )}

              {/* Biography */}
              <div>
                <h2 className="text-3xl font-bold mb-4">Biografia</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {cadeira.bio}
                </p>
              </div>

              {/* Additional Info */}
              <div className="grid sm:grid-cols-2 gap-6 pt-6">
                <div className="bg-card rounded-xl p-6 shadow-md border border-border">
                  <h3 className="font-bold mb-2">Ano de Posse</h3>
                  <p className="text-3xl font-bold text-primary">
                    {cadeira.anoPosse}
                  </p>
                </div>
                <div className="bg-card rounded-xl p-6 shadow-md border border-border">
                  <h3 className="font-bold mb-2">Número da Cadeira</h3>
                  <p className="text-3xl font-bold text-primary">
                    {cadeira.numero}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
