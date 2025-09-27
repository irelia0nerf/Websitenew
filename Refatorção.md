# Guia de Refatoração do Projeto Foundlab

## 1\. Introdução: O Porquê Desta Mudança

Este documento é um guia completo para refatorar a nossa aplicação React, transformando-a de uma estrutura com componentes monolíticos e estilos embutidos para uma arquitetura modular, manutenível e escalável.

O objetivo principal é adotar as melhores práticas do ecossistema React para melhorar a organização, a legibilidade e a manutenibilidade do código a longo prazo.

## 2\. Princípios Fundamentais da Refatoração

Antes de iniciar a refatoração, é importante compreender os princípios que irão nortear todas as mudanças propostas neste guia.

Aplicaremos quatro princípios em todo o projeto:

1. **Componentização Granular:** Quebrar componentes grandes e complexos (como `AiEngines.tsx`) em componentes menores e focados. Cada componente deve ter uma única responsabilidade.
2. **Estilização com Escopo (CSS Modules):** Substituir todas as tags `<style>` embutidas nos arquivos `.tsx` por arquivos de estilo dedicados (`.module.css`). Isso evita conflitos de CSS, organiza o código e melhora a experiência de desenvolvimento.
3. **Estrutura de Arquivos Consistente:** Para cada componente complexo, criaremos uma pasta dedicada que abrigará seu arquivo principal (`.tsx`), seu arquivo de estilos (`.module.css`) e quaisquer sub-componentes.
4. **Centralização de Elementos Comuns:** Ícones e animações `@keyframes` devem ser centralizados para fácil reutilização e manutenção.

---

## 3\. Guia de Implementação Passo a Passo

Siga as instruções abaixo para cada componente principal do projeto.

### 3.1. Refatoração da Seção `AiEngines` (Exemplo Principal)

Esta é a refatoração mais complexa e serve como modelo para as outras.

**1. Estrutura de Arquivos:**
Crie a seguinte estrutura de pastas dentro de `src/components/`:

```
src/components/
└── AiEnginesSection/
    ├── AiEngines.tsx             # Componente principal (orquestrador)
    ├── AiEngines.module.css      # Estilos dedicados
    ├── AiArchitectureFlow.tsx    # Sub-componente para o diagrama
    ├── AiEnginesCarousel.tsx     # Sub-componente para o carrossel
    ├── icons.tsx                 # Ícones específicos desta seção
    └── FlowNode.tsx              # Componente reutilizável para os nós do diagrama
```

**2. Mova os Estilos:**

- Crie o arquivo `AiEngines.module.css` dentro da nova pasta.
- **Recorte** todas as regras de CSS que estão dentro das tags `<style>` nos componentes `ArchitectureAnimations` e `CarouselAnimations` (dentro de `AiEngines.tsx`) e **cole-as** no novo arquivo `AiEngines.module.css`.
- Renomeie as classes para usar o padrão `camelCase` (ex: `.carousel__body` se torna `.carouselBody`).
- Exclua os componentes `ArchitectureAnimations` e `CarouselAnimations`, pois não são mais necessários.

**3. Extraia os Sub-Componentes:**

- Siga as instruções e o código da nossa conversa anterior para criar e preencher os arquivos:
  - `icons.tsx`
  - `FlowNode.tsx`
  - `AiArchitectureFlow.tsx`
  - `AiEnginesCarousel.tsx`
- Lembre-se de importar os `styles` do arquivo `.module.css` em cada componente que precisar deles. Ex: `import styles from './AiEngines.module.css';` e usar `className={styles.minhaClasse}`.

**4. Atualize o Componente Principal:**

- Substitua o conteúdo de `src/components/AiEngines.tsx` pelo código refatorado que agora apenas importa e orquestra os sub-componentes.
- No arquivo `src/App.tsx`, atualize a importação para apontar para o novo local: `import AiEngines from './components/AiEnginesSection/AiEngines';`

### 3.2. Refatoração dos Outros Componentes

Aplique o mesmo padrão de "criar pasta -\> mover estilos -\> refatorar" para os seguintes componentes:

#### **`Hero.tsx`**

1. **Estrutura:** Crie a pasta `src/components/HeroSection/`.
2. **Estilos:** Crie `Hero.module.css`. Embora `Hero.tsx` não tenha uma tag `<style>`, ele contém o componente `AnimatedCtaButton` com estilos complexos que se beneficiariam de um arquivo CSS.
3. **Componentização:**
   - Crie `src/components/HeroSection/AnimatedCtaButton.tsx` e mova o componente do botão para lá.
   - Crie `src/components/HeroSection/Hero.tsx` para o componente principal.
4. **Refatoração:** Atualize `Hero.tsx` para importar `AnimatedCtaButton`. Atualize `App.tsx` para importar de `HeroSection/Hero.tsx`.

#### **`Modal.tsx` e `GlobalLoadingIndicator.tsx`**

Esses componentes são mais simples e podem ser refatorados no local.

1. **Estilos:**
   - Para `Modal.tsx`, crie `Modal.module.css`.
   - Para `GlobalLoadingIndicator.tsx`, crie `GlobalLoadingIndicator.module.css`.
2. **Mover CSS:**
   - Recorte o conteúdo da tag `<style>` de cada componente e cole no seu respectivo arquivo `.module.css`.
   - Remova a tag `<style>` do arquivo `.tsx`.
   - Importe os estilos: `import styles from './Modal.module.css';`.
   - Aplique as classes usando `className={styles.nomeDaClasse}`.

#### **`Technology.tsx`**

Este componente é um candidato perfeito para a mesma refatoração do `AiEngines`.

1. **Estrutura:** Crie a pasta `src/components/TechnologySection/`.
2. **Estilos:** Crie `Technology.module.css`. Mova os estilos da tag `<style>` para este arquivo.
3. **Componentização:**
   - Crie `src/components/TechnologySection/TabButton.tsx`.
   - Crie `src/components/TechnologySection/TechCard.tsx`.
4. **Refatoração:**
   - Mova os componentes `TabButton` e `TechCard` para seus próprios arquivos.
   - Atualize o arquivo principal `Technology.tsx` (que você moverá para dentro da nova pasta) para importar seus sub-componentes e os estilos do `.module.css`.
   - Atualize a importação em `App.tsx`.

#### **`Partners.tsx`**

1. **Estrutura:** Crie a pasta `src/components/PartnersSection/`.
2. **Estilos:** Crie `Partners.module.css` e mova os estilos da tag `<style>` para lá.
3. **Componentização:**
   - Mova os ícones (`GovernanceIcon`, `ValidationIcon`, etc.) para um arquivo `icons.tsx` dentro desta pasta ou para um arquivo de ícones mais global.
   - O componente `MarqueeContent` pode permanecer no arquivo principal, pois está fortemente acoplado a ele, ou ser extraído se preferir.
4. **Refatoração:** Mova `Partners.tsx` para a nova pasta e atualize as importações e o uso de estilos.

### 3.3. Centralização e Limpeza

**1. Ícones:**

- Considere criar uma pasta `src/components/icons/` e mover todos os ícones SVG reutilizáveis para lá, como `TechIcons.tsx` e outros ícones específicos de componentes. Isso centraliza seus ativos visuais.

**2. Global CSS:**

- Se houver animações `@keyframes` ou estilos que são verdadeiramente globais (usados em muitos componentes não relacionados), considere movê-los para o `index.css` (se você tiver um) ou criar um `styles/global.css` e importá-lo no seu `App.tsx`.

### 4\. Conclusão

Ao final desta refatoração, você terá um projeto com:

- **Pastas de componentes auto-contidas:** Cada parte da sua UI vive em seu próprio diretório, facilitando a localização e modificação.
- **Estilos com escopo e sem conflitos:** O uso de CSS Modules garante que as alterações de estilo em um componente não quebrarão a UI em outro lugar.
- **Código mais limpo e legível:** Componentes menores e focados são mais fáceis de entender, depurar e testar.
- **Uma base sólida para o crescimento:** Adicionar novos recursos ou modificar os existentes será um processo muito mais rápido e seguro.

Este é um investimento no futuro do seu projeto. Boa refatoração\!
