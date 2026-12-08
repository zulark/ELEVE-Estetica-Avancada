# ÉLEVÉ · Estética Avançada

Landing page de uma clínica de estética premium em Curitiba. A clínica não existe: criei a marca, os textos e os dados para este projeto de portfólio.

**[Ver o site no ar →](https://zulark.github.io/ELEVE-Estetica-Avancada/)**

> Clínica, equipe, depoimentos, preços e contatos são fictícios. O rosto que aparece no antes e depois foi gerado por IA e não é de uma paciente real.

![Página inicial da ÉLEVÉ](docs/screenshots/hero.jpg)

## A ideia

O briefing pedia um site "chique e elegante" para uma clínica de alto padrão no Batel. O risco era cair no visual de salão de beleza genérico ou de loja virtual, com cards quadrados, grade de produtos e botão de comprar em todo lugar. Fui pelo caminho contrário e me inspirei em revista de moda e em sites editoriais: bastante respiro, tipografia serifada grande, fotos em formas orgânicas no lugar de retângulos e animações lentas.

Também quis que o texto passasse uma mensagem além do "faça um procedimento". A ÉLEVÉ se apresenta como um tempo que a cliente reserva para si. A faixa de vídeo resume isso: *sentir-se bem na própria pele não é luxo, é cuidado.*

## O que tem de interessante

### Tratamento interativo da pele

<img src="docs/screenshots/tratamento-interativo.webp" alt="Cursor passando sobre o rosto e limpando a pele aos poucos" width="360" align="right">

Na seção de resultados, você passa o mouse (ou o dedo, no celular) sobre um rosto com acne leve e "trata" a pele por onde passa. A área tratada fica, um contador mostra quanto já foi tratado e, ao passar de 80%, o resto se completa sozinho.

Quando a seção aparece, o próprio cursor dá uma pincelada de demonstração, para ninguém ficar sem entender que dá para interagir.

A ideia veio do site do Lando Norris, onde o capacete aparece sob o cursor. Aqui são duas fotos e uma máscara desenhada em `<canvas>`, sem biblioteca nenhuma.

<br clear="right">

### Concierge virtual

Em vez de um chatbot com IA (que num site estático exigiria expor uma chave de API), fiz uma conversa roteirizada: três perguntas sobre o que a cliente quer cuidar e, no fim, uma recomendação com foto, duração e preço do tratamento, mais um botão que abre o WhatsApp com a mensagem pronta. Tem "digitando…", respostas em botões e funciona de qualquer link `#concierge` da página.

![Concierge recomendando Limpeza de Pele Premium](docs/screenshots/concierge.jpg)

### Agendamento pelo site

O formulário de contato mostra os próximos dias de funcionamento (domingo fica de fora, sábado tem menos horários) e monta uma mensagem para o WhatsApp com nome, tratamento, dia e horário. As datas são calculadas no navegador, então não ficam presas ao dia do deploy.

![Formulário de contato com dia e horário escolhidos](docs/screenshots/contato.jpg)

### Outros detalhes


**Abertura.** Na primeira visita, as letras do nome sobem uma a uma e uma cortina grafite revela o site. Na mesma sessão ela não se repete, e quem prefere menos movimento não vê.

**Títulos palavra por palavra.** Cada título de seção surge de dentro de uma máscara, palavra por palavra, quando entra na tela.

**Imagens em formas orgânicas.** As fotos usam `border-radius` com oito valores, o que gera formas de "gota" que se adaptam a qualquer tamanho. Atrás de cada uma, uma forma mais clara muda de contorno devagar, em loop.

**Serviços como menu editorial.** No desktop, passar o mouse sobre um tratamento da lista troca a foto ao lado com um crossfade, como num cardápio de restaurante caro. No celular, cada item ganha uma miniatura própria.

![Lista de tratamentos com foto em forma orgânica](docs/screenshots/tratamentos.jpg)

**Vídeos que não pesam.** Os vídeos só começam a baixar quando chegam perto da tela e pausam quando saem dela. Quem tem a opção de reduzir movimento ativada no sistema não vê nada tocar sozinho.

**Mapa nos tons da marca.** O mapa do Google ganha filtros de cor para combinar com a paleta, com um cartão de endereço por cima.

**Link bonito ao compartilhar.** Mandar o link no WhatsApp ou no LinkedIn mostra um card com a marca, em vez de um link cru.

**Detalhes de acabamento:**
- texto que aparece suavemente ao rolar a página;
- header que fica translúcido depois do topo;
- menu mobile em tela cheia;
- botão de WhatsApp sempre à mão, com a mensagem já preenchida;
- FAQ que abre e fecha suavemente só com CSS (`<details>` e `::details-content`).

## No celular

O site foi pensado primeiro para o celular, já que boa parte das clientes chegaria pelo Instagram.

![Três telas no celular: início, concierge e tratamento interativo](docs/screenshots/mobile.jpg)

## Seções

Hero · Sobre · Diferenciais · Tratamentos · Como funciona (antes e depois interativo) · Faixa de vídeo · Equipe · Depoimentos · Estrutura · Campanha de primeira visita · Dúvidas frequentes · Contato e mapa · Rodapé

![Seção Sobre](docs/screenshots/sobre.jpg)

## Tecnologias

- [Next.js 16](https://nextjs.org) com App Router, exportado como site estático
- React 19 e TypeScript
- [Tailwind CSS v4](https://tailwindcss.com): cores, fontes, curvas de animação e as formas orgânicas viram tokens no `@theme`, então não há nenhum valor arbitrário espalhado pelas classes
- Playfair Display e DM Sans via `next/font`
- Deploy no GitHub Pages com GitHub Actions

Não usei biblioteca de animação nem de componentes. Tudo é CSS, `IntersectionObserver` e canvas.

## Rodando na sua máquina

```bash
npm install
npm run dev
```

Abra **http://localhost:3000/ELEVE-Estetica-Avancada**. O caminho extra existe porque o site é publicado numa subpasta do GitHub Pages, e o `basePath` do `next.config.ts` vale também no modo de desenvolvimento.

Para gerar a versão estática, que vai para a pasta `out/`:

```bash
npm run build
```

Se você fizer um fork com outro nome de repositório, troque o `basePath` em `next.config.ts`. Imagens e vídeos passam pela função `asset()` (`app/lib/asset.ts`), que coloca o prefixo certo nos caminhos.

## Estrutura

```
app/
├── components/   seções da página e peças reaproveitáveis (Button, Container, BlobImage…)
├── data/         serviços, equipe, depoimentos, galeria, FAQ, contato e roteiro do concierge
├── lib/          utilitários
├── globals.css   tokens do tema e estilos base
└── page.tsx      monta a página
public/
├── img/          fotos (créditos em img/CREDITS.md)
└── video/
docs/
└── screenshots/  imagens deste README
```

## Créditos

- Fotos de detalhes, texturas e vídeos: [Pexels](https://www.pexels.com), com a lista completa em [`public/img/CREDITS.md`](public/img/CREDITS.md).
- Retratos do antes e depois: gerados por IA, de uma pessoa que não existe.
- Marca, textos e identidade da ÉLEVÉ: criados para este projeto.

---

Feito por [@zulark](https://github.com/zulark). Se quiser trocar uma ideia sobre o projeto, abre uma issue ou me chama.
