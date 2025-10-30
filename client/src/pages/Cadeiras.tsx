import { useState, useMemo } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Breadcrumb from "@/components/layout/Breadcrumb";
import SearchBar from "@/components/sections/SearchBar";
import MemberCard from "@/components/sections/MemberCard";
import { useAOS } from "@/hooks/useAOS";
import cadeirasData from "@/data/cadeiras.json";

export default function Cadeiras() {
  useAOS();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCadeiras = useMemo(() => {
    return cadeirasData.filter((cadeira) =>
      cadeira.nome.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 pt-24 pb-16">
        <div className="container">
          <Breadcrumb items={[{ label: "Cadeiras" }]} />

          {/* Page Header */}
          <div className="mb-12">
            <h1 className="text-5xl font-bold mb-4">Cadeiras</h1>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Conheça as acadêmicas que ocupam as 40 cadeiras da Academia
              Feminina de Letras do Paraná. Cada cadeira homenageia uma patrona
              ilustre da literatura brasileira.
            </p>
          </div>

          {/* Search Bar */}
          <div className="mb-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <SearchBar
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Buscar por nome da acadêmica..."
            />
            <div className="text-sm text-muted-foreground">
              {filteredCadeiras.length} cadeira
              {filteredCadeiras.length !== 1 ? "s" : ""} encontrada
              {filteredCadeiras.length !== 1 ? "s" : ""}
            </div>
          </div>

          {/* Grid of Cards */}
          {filteredCadeiras.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" data-aos="fade-up">
              {filteredCadeiras.map((cadeira) => (
                <MemberCard
                  key={cadeira.id}
                  id={cadeira.id}
                  nome={cadeira.nome}
                  foto={cadeira.foto}
                  patrona={cadeira.patrona}
                  anoPosse={cadeira.anoPosse}
                  numero={cadeira.numero}
                  linkPrefix="/cadeiras"
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-lg text-muted-foreground">
                Nenhuma cadeira encontrada com o termo "{searchTerm}".
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
