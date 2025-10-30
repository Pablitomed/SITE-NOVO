import { useState, useMemo } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Breadcrumb from "@/components/layout/Breadcrumb";
import SearchBar from "@/components/sections/SearchBar";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAOS } from "@/hooks/useAOS";
import patronasData from "@/data/patronas.json";

interface Patrona {
  id: string;
  nome: string;
  foto: string;
  bio: string;
  anoNascimento: number;
  anoFalecimento: number | null;
  obrasPrincipais: string;
}

export default function Patronas() {
  useAOS();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPatrona, setSelectedPatrona] = useState<Patrona | null>(null);

  const filteredPatronas = useMemo(() => {
    return patronasData.filter((patrona) =>
      patrona.nome.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 pt-24 pb-16">
        <div className="container">
          <Breadcrumb items={[{ label: "Patronas" }]} />

          {/* Page Header */}
          <div className="mb-12">
            <h1 className="text-5xl font-bold mb-4">Patronas</h1>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Homenageamos as grandes escritoras brasileiras que inspiram as
              cadeiras da Academia Feminina de Letras do Paraná.
            </p>
          </div>

          {/* Search Bar */}
          <div className="mb-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <SearchBar
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Buscar por nome da patrona..."
            />
            <div className="text-sm text-muted-foreground">
              {filteredPatronas.length} patrona
              {filteredPatronas.length !== 1 ? "s" : ""} encontrada
              {filteredPatronas.length !== 1 ? "s" : ""}
            </div>
          </div>

          {/* Grid of Cards */}
          {filteredPatronas.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredPatronas.map((patrona) => (
                <div
                  key={patrona.id}
                  onClick={() => setSelectedPatrona(patrona)}
                  className="group relative bg-card rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer border border-border"
                >
                  {/* Image */}
                  <div className="relative aspect-square overflow-hidden bg-muted">
                    <img
                      src={patrona.foto}
                      alt={patrona.nome}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-card-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                      {patrona.nome}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {patrona.anoNascimento} -{" "}
                      {patrona.anoFalecimento || "Presente"}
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
                Nenhuma patrona encontrada com o termo "{searchTerm}".
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Modal */}
      <Dialog open={!!selectedPatrona} onOpenChange={() => setSelectedPatrona(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedPatrona && (
            <>
              <DialogHeader>
                <DialogTitle className="text-3xl font-bold">
                  {selectedPatrona.nome}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-6 pt-4">
                <div className="aspect-video rounded-xl overflow-hidden">
                  <img
                    src={selectedPatrona.foto}
                    alt={selectedPatrona.nome}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-muted-foreground mb-1">
                    PERÍODO DE VIDA
                  </h4>
                  <p className="text-lg font-semibold">
                    {selectedPatrona.anoNascimento} -{" "}
                    {selectedPatrona.anoFalecimento || "Presente"}
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-muted-foreground mb-2">
                    BIOGRAFIA
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedPatrona.bio}
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-muted-foreground mb-2">
                    OBRAS PRINCIPAIS
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedPatrona.obrasPrincipais}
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
