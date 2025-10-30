import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { BookOpen, Users, Award, ArrowRight } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useAOS } from "@/hooks/useAOS";

export default function Home() {
  useAOS();
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/10 to-background -z-10" />
        
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6" data-aos="fade-right">
              <div className="inline-block px-4 py-2 bg-accent/20 rounded-full text-accent-foreground text-sm font-medium">
                Desde 1970
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                Academia Feminina de Letras do Paraná
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Promovendo a literatura feminina e valorizando as vozes das
                mulheres escritoras do Paraná há mais de 50 anos.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link href="/cadeiras">
                  <Button size="lg" className="gap-2">
                    Conheça as Acadêmicas
                    <ArrowRight size={20} />
                  </Button>
                </Link>
                <Link href="/contato">
                  <Button size="lg" variant="outline" className="gap-2">
                    Entre em Contato
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Image Grid */}
            <div className="grid grid-cols-2 gap-4" data-aos="fade-left" data-aos-delay="200">
              <div className="space-y-4">
                <div className="aspect-square rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=400&fit=crop"
                    alt="Literatura"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop"
                    alt="Livros"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=300&fit=crop"
                    alt="Escrita"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400&h=400&fit=crop"
                    alt="Biblioteca"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-4xl font-bold mb-4">Nossa Missão</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Dedicadas à promoção da literatura feminina e ao reconhecimento
              das escritoras paranaenses.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-border" data-aos="fade-up" data-aos-delay="0">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <BookOpen className="text-primary" size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-3">40 Cadeiras</h3>
              <p className="text-muted-foreground leading-relaxed">
                Cada cadeira representa uma escritora distinta, homenageando
                patronas ilustres da literatura brasileira.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-border" data-aos="fade-up" data-aos-delay="100">
              <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center mb-6">
                <Users className="text-accent-foreground" size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Comunidade Literária</h3>
              <p className="text-muted-foreground leading-relaxed">
                Promovemos eventos, palestras e encontros para fortalecer a
                comunidade literária feminina do Paraná.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-border" data-aos="fade-up" data-aos-delay="200">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <Award className="text-primary" size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Legado Cultural</h3>
              <p className="text-muted-foreground leading-relaxed">
                Preservamos e divulgamos o legado das escritoras paranaenses
                para as futuras gerações.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="container text-center" data-aos="zoom-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Faça Parte da Nossa História
          </h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Junte-se a nós na valorização da literatura feminina paranaense.
          </p>
          <Link href="/contato">
            <Button
              size="lg"
              variant="secondary"
              className="gap-2 text-lg px-8"
            >
              Entre em Contato
              <ArrowRight size={20} />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
