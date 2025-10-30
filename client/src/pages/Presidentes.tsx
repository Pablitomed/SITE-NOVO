import { useState, useMemo } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Breadcrumb from "@/components/layout/Breadcrumb";
import SearchBar from "@/components/sections/SearchBar";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAOS } from "@/hooks/useAOS";
import presidentesData from "@/data/presidentes.json";

interface Presidente {
  id: string;
  nome: string;
  foto: string;
  bio: string;
  mandato: string;
  realizacoes: string;
}

export default function Presidentes() {
  useAOS();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPresidente, setSelectedPresidente] = useState<Presidente | null>(null);

  const filteredPresidentes = useMemo(() => {
    return presidentesData.filter((presidente) =>
      presidente.nome.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 pt-24 pb-16">
        <div className="container">
          <Breadcrumb items={[{ label: "Presidentes" }]} />

          {/* Page Header */}
          <div className="mb-12">
            <h1 className="text-5xl font-bold mb-4">Presidentes</h1>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Conheça as mulheres que lideraram a Academia Feminina de Letras do
              Paraná ao longo de sua história, desde a fundação em 1970.
            </p>
          </div>

          {/* Search Bar */}
          <div className="mb-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <SearchBar
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Buscar por nome da presidente..."
            />
            <div className="text-sm text-muted-foreground">
              {filteredPresidentes.length} presidente
              {filteredPresidentes.length !== 1 ? "s" : ""} encontrada
              {filteredPresidentes.length !== 1 ? "s" : ""}
            </div>
          </div>

          {/* Grid of Cards */}
          {filteredPresidentes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPresidentes.map((presidente) => (
                <div
                  key={presidente.id}
                  onClick={() => setSelectedPresidente(presidente)}
                  className="group relative bg-card rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer border border-border"
                >
                  {/* Image */}
                  <div className="relative aspect-square overflow-hidden bg-muted">
                    <img
                      src={presidente.foto}
                      alt={presidente.nome}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-card-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                      {presidente.nome}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      <span className="font-medium">Mandato:</span> {presidente.mandato}
                    </p>
                    <div className="mt-4 flex items-center gap-2 text-primary font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span>Ver detalhes</span>
                      <span className="transform translate-x-0 group-hover:translate-x-1 transition-transform">
                        →
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-lg text-muted-foreground">
                Nenhuma presidente encontrada com o termo "{searchTerm}".
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Modal */}
      <Dialog open={!!selectedPresidente} onOpenChange={() => setSelectedPresidente(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedPresidente && (
            <>
              <DialogHeader>
                <DialogTitle className="text-3xl font-bold">
                  {selectedPresidente.nome}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-6 pt-4">
                <div className="aspect-video rounded-xl overflow-hidden">
                  <img
                    src={selectedPresidente.foto}
                    alt={selectedPresidente.nome}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-muted-foreground mb-1">
                    MANDATO
                  </h4>
                  <p className="text-lg font-semibold">{selectedPresidente.mandato}</p>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-muted-foreground mb-2">
                    BIOGRAFIA
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedPresidente.bio}
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-muted-foreground mb-2">
                    REALIZAÇÕES
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedPresidente.realizacoes}
                  </p>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}
