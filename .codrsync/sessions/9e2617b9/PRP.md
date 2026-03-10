# PRP: ATP — Amanhã Tem Prova — Full Product Package

## Metadata
- **Complexity:** 5/5 (Epic — 10+ files, multi-phase project)
- **Related PRPs:** None (first PRP)
- **Stack:** HTML5, CSS3, JavaScript, PowerPoint API
- **Estimated Phases:** 7 (one per deliverable)

## Objetivo
Criar todos os artefatos necessários para posicionar o ATP no mercado EdTech: conceito de produto evoluído, Business Model Canvas, protótipo de app mobile, site institucional, proposta comercial para escolas, folheto A4 e pitch deck para investidores.

## Contexto e Pesquisa

### Discovery Framework (Miro Board)
- **5 personas validadas:** Professor, Aluno, Pais, Coordenador, Diretor
- **Matriz CSD completa:** 20+ certezas, 15+ hipóteses, 15+ dúvidas
- **5 axiomas-raiz** identificados (dados→estratégia, heterogeneidade, competitividade, integração, empoderamento)
- **5 macro-temas convergentes:** Ferramenta Unificada, Clareza/Intuitividade, Inteligência de Dados, Integração Real, Diferencial Competitivo

### Insights-Chave para o Produto
1. Simplicidade radical — se o professor não usar em 30s, está complexo demais
2. UX por persona — cada ator vê interface otimizada para seu contexto
3. Dados preventivos — alerta antes da crise, não depois
4. Comunicação contextualizada — não genérica
5. Gamificação com propósito — ligada a metas pedagógicas reais

### Padrões da Comunidade (RAG)
- Para projetos web: usar HTML5 + CSS3 + JS vanilla (sem frameworks pesados)
- Arquivos separados (HTML + CSS + JS) para manutenibilidade
- Design responsivo mobile-first

## Arquitetura / Abordagem

### Estrutura de Arquivos
```
/home/dev/workspace/
├── analysis.md                    # Análise do discovery (✅ concluído)
├── PRP.md                         # Este plano
├── conceito-produto.md            # Conceito evoluído do produto
├── app/                           # Protótipo App Mobile
│   ├── index.html                 # Shell do app (navigation, layout)
│   ├── style.css                  # Estilos do app (mobile-first)
│   ├── app.js                     # Lógica do app (navegação, dados mock)
│   ├── pages/                     # Páginas por persona
│   │   ├── student.html           # Dashboard do aluno
│   │   ├── teacher.html           # Dashboard do professor
│   │   └── parent.html            # Dashboard dos pais
│   └── assets/                    # Ícones e imagens
├── site/                          # Site Institucional
│   ├── index.html                 # Landing page completa
│   ├── style.css                  # Estilos do site
│   └── script.js                  # Interações e animações
├── docs/                          # Documentos Comerciais
│   ├── bmc.html                   # Business Model Canvas interativo
│   ├── proposta-escolas.html      # Proposta comercial
│   └── folheto-a4.html            # Folheto de marketing
└── pitch/                         # Pitch Deck (gerado via API)
```

### Decisões Técnicas
- **App como PWA-ready:** HTML/CSS/JS simulando experiência mobile nativa
- **Site responsivo:** Mobile-first, sem framework, carregamento rápido
- **Documentos em HTML:** Renderizáveis no browser, imprimíveis em PDF
- **Pitch Deck:** Gerado via API de apresentações (PowerPoint)
- **Limite de 500 linhas por arquivo** — arquivos separados

## Fases de Implementação

### Fase 1: Conceito de Produto (S-001)
- [ ] Criar `conceito-produto.md` com visão expandida do produto
- [ ] Definir proposta de valor por persona (5 personas)
- [ ] Mapear funcionalidades core por ator
- [ ] Definir modelo de precificação sugerido
- [ ] Estabelecer roadmap de produto (MVP → v1 → v2)

### Fase 2: Business Model Canvas (S-002)
- [ ] Criar `docs/bmc.html` — canvas visual interativo
- [ ] Preencher 9 blocos com base no discovery:
  - Segmentos de Clientes, Proposta de Valor, Canais, Relacionamento, Receitas, Recursos-Chave, Atividades-Chave, Parcerias, Estrutura de Custos
- [ ] Incluir dados quantitativos do mercado EdTech brasileiro

### Fase 3: App Mobile ATP (S-003)
- [ ] Criar `app/index.html` — shell do app com navegação bottom-tab
- [ ] Criar `app/style.css` — design system mobile (cores, tipografia, componentes)
- [ ] Criar `app/app.js` — lógica de navegação e dados mock
- [ ] Tela de Login/Onboarding com seleção de perfil (aluno/professor/pais)
- [ ] Dashboard do Aluno: calendário de provas, progresso, revisão
- [ ] Dashboard do Professor: turmas, lançamentos, indicadores
- [ ] Dashboard dos Pais: status do filho, alertas, comunicação
- [ ] Gamificação: XP, streaks, badges por estudo
- [ ] Navegação fluida entre telas com transições

### Fase 4: Site Institucional (S-004)
- [ ] Criar `site/index.html` — landing page completa
- [ ] Criar `site/style.css` — design responsivo e profissional
- [ ] Criar `site/script.js` — animações e interações
- [ ] Hero section com proposta de valor clara
- [ ] Seção de funcionalidades por persona (professor, aluno, pais, gestor)
- [ ] Seção de diferencial competitivo
- [ ] Seção de depoimentos/casos de uso
- [ ] CTA para agendar demo / conhecer planos
- [ ] Footer com informações de contato

### Fase 5: Proposta para Escolas (S-005)
- [ ] Criar `docs/proposta-escolas.html` — documento profissional
- [ ] Apresentação do problema (com dados do discovery)
- [ ] Solução ATP com funcionalidades por ator
- [ ] Modelos de planos e precificação
- [ ] Cases / resultados esperados
- [ ] Próximos passos (pilot, implementação, suporte)

### Fase 6: Folheto A4 (S-006)
- [ ] Criar `docs/folheto-a4.html` — design imprimível frente/verso
- [ ] Frente: hero, proposta de valor, 3 benefícios principais
- [ ] Verso: funcionalidades, depoimento, QR code, contato
- [ ] Otimizado para impressão A4 (margens, cores CMYK-safe)

### Fase 7: Pitch Deck para Investidores (S-007)
- [ ] Gerar apresentação via API de apresentações
- [ ] Slides: Problema, Solução, Mercado, Produto, Modelo de Negócio, Tração, Time, Ask
- [ ] Incluir dados do mercado EdTech brasileiro
- [ ] Incorporar insights do discovery (personas, pain points validados)
- [ ] Adicionar mockups do app como prova de conceito

## Tratamento de Erros
- **Riscos conhecidos:**
  - Arquivos grandes (>500 linhas) → mitigado com separação CSS/JS
  - App com muitas telas → mitigado com SPA single-file + seções
  - Pitch deck depende de API externa → fallback com conteúdo markdown
- **Padrões de erro anteriores:** Nenhum (primeiro projeto no workspace)
- **Mitigação:** Testar cada artefato antes de seguir para o próximo

## Métricas de Sucesso
- [ ] 7 artefatos completos e funcionais
- [ ] App mobile com 3 dashboards (aluno, professor, pais) navegáveis
- [ ] Site institucional responsivo e profissional
- [ ] Todos os documentos renderizáveis e imprimíveis
- [ ] Pitch deck com 10+ slides profissionais
- [ ] Conceito de produto coerente e baseado no discovery

## Critérios de Aceite
- [ ] Cada arquivo HTML renderiza corretamente no browser
- [ ] App simula experiência mobile com navegação funcional
- [ ] Site é responsivo (mobile + desktop)
- [ ] BMC contém todos os 9 blocos preenchidos
- [ ] Proposta e folheto são imprimíveis em qualidade
- [ ] Pitch deck é baixável como .pptx
- [ ] Todos os conteúdos são coerentes com o discovery framework
