# Visto por Último

**Jogo cooperativo de investigação para jogar no navegador, de 2 a 4 pessoas na mesma sala.**
Vocês compraram um celular usado num brique. Ele é da Lena, uma estudante de 22 anos desaparecida há nove dias. A polícia diz que ela foi embora por vontade própria. O celular diz outra coisa.

▶️ **Jogar:** https://gabrielseibel.github.io/visto-por-ultimo/

## Como funciona

- Quem tem notebook ou tablet **cria a sala** e vira a **Central**. Os outros entram pelo **QR code** com o celular.
- Cada pessoa tem um papel, e **ninguém vê tudo**:
  - 📱 **Celular**: segura o celular da Lena (17 apps). Só essa pessoa vê o aparelho.
  - 🗺️ **Central**: buscador, mapa da cidade e registros públicos. É o anfitrião e guarda o save.
  - 🔬 **Analista**: laboratório de foto e áudio, leitor de backup, arquivos protegidos.
  - 💬 **Contato**: conversa com a mãe, a melhor amiga, o ex e outros. Decide em quem confiar.
- Com 2 pessoas, a Central acumula Analista e Contato. Com 3, a Central acumula o Contato.
- As pistas viram cartões no **mural**. Ligar 2 ou 3 cartões com o fio vermelho gera deduções; as deduções principais fecham cada capítulo.
- **Prólogo + 5 capítulos**, cerca de 2 a 3 horas no total. O jogo salva entre capítulos.
- **5 finais** e 4 epílogos, conforme o que vocês descobrirem, salvarem no pendrive e decidirem juntos.
- **Modo sofá**: tudo num aparelho só, para jogar sem conexão entre aparelhos.
- Três dificuldades: Tranquilo, Investigador e Noite em claro.

## Rodar localmente

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # gera dist/
npm run solver     # confere se o caso tem solução (231 verificações)
npm run prompts    # regenera docs/IMAGENS.md
```

Para testar vários "aparelhos" no mesmo computador, abra abas com `?rede=local` no endereço: as abas conversam entre si sem internet.

## Conexão entre aparelhos

A conexão é direta entre os aparelhos (WebRTC), com o servidor público gratuito do [PeerJS](https://peerjs.com) só para apresentar um aparelho ao outro. Funciona melhor com todos no **mesmo Wi-Fi**. Se a conexão falhar, joguem no modo sofá.

## Imagens

As imagens foram geradas no Nano Banana a partir de `docs/IMAGENS.md` (prompts, proporções e nomes de arquivo) e ficam em `public/img/`. Para trocar uma imagem, basta substituir o JPG com o mesmo nome; se faltar alguma, o jogo mostra um quadro provisório com a descrição. Cada push na `main` publica o site de novo.

A `cam_borrada.jpg` é a versão tremida (a que aparece no celular), feita a partir da foto original; a original, com o emblema do carro suavizado, é a `cam_borrada_nitida.jpg`, que o laboratório revela quando a foto é tratada.

## Estrutura

```
src/
  case/       o caso: evidências, deduções, conteúdo do celular, buscador, personagens, capítulos, finais, imagens
  engine/     estado do jogo e regras (reducer puro)
  net/        sala: anfitrião, convidados, PeerJS e BroadcastChannel
  ui/         lobby, celular (Orbe OS), mesa (mural, buscador, mapa, registros, laboratório, conversas, dossiê)
scripts/      solver do caso e gerador dos prompts de imagem
docs/         IMAGENS.md
```

## Aviso

Ficção. Cidade, pessoas, empresas e órgãos são inventados; qualquer semelhança é coincidência. Contém desaparecimento, ameaça e angústia de familiares, sem violência explícita. Num caso real, procure a polícia imediatamente: não existe prazo de 24 horas para registrar um desaparecimento.
