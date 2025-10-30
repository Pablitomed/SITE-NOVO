# AFLP Website - Lista de Tarefas

## Estrutura e Navegação
- [x] Criar menu fixo e transparente (sticky header) com efeito de opacidade ao rolar
- [x] Implementar breadcrumbs em todas as páginas internas
- [x] Adicionar CTAs visíveis no menu e rodapé (Contato, Associe-se)
- [x] Criar estrutura de rotas para Home, Cadeiras, Presidentes, Patronas e Contato

## Páginas Principais
- [x] Desenvolver página Home com introdução e destaques
- [x] Criar página de listagem de Cadeiras com grid de cartões
- [x] Criar página de listagem de Presidentes com grid de cartões
- [x] Criar página de listagem de Patronas com grid de cartões
- [x] Desenvolver página de detalhes individuais para Cadeiras
- [x] Criar página de Contato com formulário

## Funcionalidades de Busca e Filtro
- [x] Implementar campo de busca por nome nas páginas de listagem
- [ ] Adicionar filtros (por ano, por cadeira) nas páginas de listagem
- [x] Criar sistema de busca em tempo real (debounced)

## Interatividade e Efeitos Visuais
- [x] Adicionar efeitos de hover nos cartões de membros (elevação, sombra)
- [x] Implementar animações de entrada (scroll reveal) para elementos principais
- [x] Criar modais para exibição rápida de detalhes de Presidentes e Patronas
- [x] Adicionar transições suaves entre páginas

## Design e Layout
- [x] Definir paleta de cores elegante e moderna
- [x] Configurar tipografia sofisticada (Google Fonts)
- [x] Implementar layout em grid dinâmico e responsivo
- [x] Criar componentes reutilizáveis (Card, Modal, SearchBar, FilterBar)

## Dados e Conteúdo
- [x] Criar estrutura de dados JSON para Cadeiras (40 membros)
- [x] Criar estrutura de dados JSON para Presidentes (9 membros)
- [x] Criar estrutura de dados JSON para Patronas (40 membros)
- [x] Adicionar imagens placeholder para todos os membros

## Otimização e Performance
- [x] Implementar lazy loading para imagens
- [ ] Otimizar assets (minificação, compressão)
- [x] Garantir design responsivo (mobile-first)
- [x] Testar performance em diferentes dispositivos

## Formulário de Contato
- [x] Criar formulário com validação de campos
- [x] Implementar feedback visual de sucesso/erro
- [ ] Adicionar proteção contra spam (honeypot ou similar)

## Testes e Validação
- [x] Testar responsividade em mobile, tablet e desktop
- [x] Validar acessibilidade (contraste, navegação por teclado)
- [x] Testar todos os links e navegação
- [x] Verificar carregamento de imagens

## Documentação
- [x] Criar guia de uso do site (userGuide.md)
- [x] Documentar estrutura de dados
- [x] Adicionar instruções de manutenção

## Sistema de Gerenciamento de Conteúdo (CMS)
- [ ] Instalar e configurar Decap CMS
- [ ] Criar arquivo de configuração do CMS (config.yml)
- [ ] Configurar coleções para Cadeiras, Presidentes e Patronas
- [ ] Criar página de admin (/admin)
- [ ] Configurar autenticação via GitHub
- [ ] Testar criação, edição e exclusão de conteúdo
- [ ] Documentar acesso e uso do CMS
