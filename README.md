# 🎯 Analisador de Perfis LinkedIn

Uma aplicação web moderna construída com Next.js e React que automatiza a análise e seleção de candidatos do LinkedIn, encontrando os perfis mais aderentes a uma vaga através de algoritmos de pontuação inteligentes.

## ✨ Funcionalidades

- **Descrição de Vaga Estruturada**: Interface intuitiva para cadastrar todos os requisitos da posição
- **Upload de Perfis em Massa**: Suporte para importação via CSV ou JSON
- **Análise Automatizada**: Sistema de pontuação baseado em múltiplos critérios
- **Top 5 Candidatos**: Ranking automático dos perfis mais qualificados
- **Justificativas Detalhadas**: Explicação clara do score de cada candidato

## 🚀 Como Funciona

O sistema utiliza um algoritmo de pontuação ponderada que avalia:

- **Escolaridade** (20 pontos): Compatibilidade com o grau de formação exigido
- **Habilidades Obrigatórias** (30 pontos): Match com conhecimentos essenciais
- **Habilidades Desejadas** (20 pontos): Bônus por competências diferenciais
- **Experiência Profissional** (30 pontos): Adequação aos anos de experiência requeridos

**Score Total**: 100 pontos possíveis

## 📋 Pré-requisitos

- Node.js 14.x ou superior
- npm ou yarn

## 🔧 Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/linkedin-analyzer.git

# Entre no diretório
cd linkedin-analyzer

# Instale as dependências
npm install
# ou
yarn install
```

## 🏃 Executando o Projeto

```bash
# Modo desenvolvimento
npm run dev
# ou
yarn dev

# Modo produção
npm run build
npm start
```

Acesse `http://localhost:3000` no seu navegador.

## 📁 Formato dos Arquivos de Entrada

### CSV (Recomendado)

```csv
name,linkedin_url,education,skills,experience
João Silva,https://linkedin.com/in/joaosilva,Bacharelado em Ciência da Computação,"JavaScript, React, Node.js",5
Maria Santos,https://linkedin.com/in/mariasantos,Mestrado em Engenharia,"Python, Django, AWS",8
```

### JSON

```json
[
  {
    "name": "João Silva",
    "linkedin_url": "https://linkedin.com/in/joaosilva",
    "education": "Bacharelado em Ciência da Computação",
    "skills": "JavaScript, React, Node.js",
    "experience": "5"
  }
]
```

### Campos Obrigatórios

- `name`: Nome completo do candidato
- `linkedin_url`: Link do perfil no LinkedIn
- `education`: Grau de escolaridade
- `skills`: Habilidades técnicas (separadas por vírgula)
- `experience`: Anos de experiência (número)

## 🎨 Tecnologias Utilizadas

- **Next.js 14**: Framework React com App Router
- **React 18**: Biblioteca para interfaces
- **Tailwind CSS**: Estilização utility-first
- **Lucide React**: Ícones modernos
- **TypeScript**: Tipagem estática (opcional)

## 📊 Fluxo de Uso

1. **Passo 1**: Preencha os requisitos da vaga (título, escolaridade, habilidades, experiência)
2. **Passo 2**: Faça upload do arquivo CSV ou JSON com os perfis dos candidatos
3. **Passo 3**: Visualize o ranking dos 5 candidatos mais aderentes com justificativas detalhadas

## 🎯 Exemplo de Análise

Para uma vaga de **Desenvolvedor Full Stack Sênior** que requer:
- Bacharelado em Computação
- React, Node.js, TypeScript (obrigatórios)
- AWS, Docker (desejados)
- 5 anos de experiência

O sistema irá:
- ✅ Pontuar positivamente perfis com formação adequada
- ✅ Priorizar candidatos com todas as habilidades obrigatórias
- ✅ Dar bônus para habilidades desejadas encontradas
- ✅ Avaliar proporcionalmente a experiência profissional

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer um fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abrir um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Autor

Desenvolvido com ❤️ para otimizar processos de recrutamento e seleção.

## 📞 Suporte

Para dúvidas ou sugestões, abra uma issue no GitHub ou entre em contato através do LinkedIn.

---

**Nota**: Esta é uma ferramenta de apoio à decisão. A avaliação final dos candidatos deve sempre considerar aspectos adicionais em entrevistas e dinâmicas específicas.
