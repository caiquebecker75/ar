# AR 75 LAB

Displays da 75 LAB em realidade aumentada, em tamanho real, direto no celular (sem app).
Publicado no GitHub Pages: `https://projetos.75lab.com.br/ar/<pasta-do-display>/`

| Aparelho | Como abre o AR |
|---|---|
| iPhone (Safari) | AR Quick Look, com o `display.usdz` |
| Android (Chrome) | WebXR no navegador ou Google Scene Viewer, com o `display.glb` |
| Computador | Visualizador 3D + QR code para abrir no celular |

A escala fica travada (`ar-scale="fixed"`): o cliente não consegue aumentar nem diminuir o display.

## Displays

| Pasta | Cliente | Medidas (A × L × P) |
|---|---|---|
| `famosa-display-maromba/` | Agrícola Famosa, Display Maromba M | 137 × 109 × 40 cm |
| `famosa-display-maromba-p/` | Agrícola Famosa, Display Maromba P | 137 × 58 × 40 cm |
| `famosa-arco-melao/` | Agrícola Famosa, Testeira Arco Melão Famosa | 53 × 106 × 9 cm |
| `famosa-portal-melao/` | Agrícola Famosa, Portal Melão Famosa (com tapete de chão) | 257 × 274 × 271 cm |
| `famosa-carenagem-melao/` | Agrícola Famosa, Carenagem de pallet Melão Famosa (com pallet e caixas) | 169 × 120 × 100 cm |
| `mars-display-flex/` | Mars Petcare, Display Flex Whiskas & Pedigree (modelo de referência, por medida e fotos do protótipo) | 146 × 44,5 × 33 cm |
| `mars-display-polionda/` | Mars Petcare, Display Polionda Whiskas & Pedigree (4 prateleiras, com produtos) | 147 × 33 × 45 cm |
| `panasonic-modulo-lavanderia/` | Panasonic, Módulo de Lavanderia (projeto P09426 R06, com tela de LED e as duas lavadoras) | 145 × 178 × 99 cm |
| `ngv-stand-conexao-farma/` | NGV Ecossistema, stand Conexão Farma 2027 (Abradilan) | 3 × 8 × 5 m (ambiente inteiro) |
| `alltak-stand-revest-facil/` | Alltak, stand Revest Fácil (projeto P09626 R02): com testeira (`display`) e sem testeira (`sem-testeira`), luz assada, folhagem com recorte, modo imersivo | 6,8 × 12 × 7 m |
| `savencia-clipstrip-frescatino/` | Savencia, Clip Strip Frescatino | 70 × 10 × 6 cm |
| `savencia-display-pp-polenguinho/` | Savencia, Display PP Polenguinho (Update) | 140 × 18 × 24 cm |
| `savencia-display-m-polenguinho/` | Savencia, Display M Polenguinho (Update, largo, sem produtos) | 140 × 36 × 24 cm |
| `savencia-display-pp-frescatino/` | Savencia, Display PP Frescatino | 145 × 17 × 24 cm (faca) |
| `scala-queijos-scala-flow/` | Queijos Scala, display gravitacional Scala Flow: 4 modelos numa página (`?modelo=m1-1`, `m1-3`, `m2-1`, `m2-2`). M1 na R03 (meia lua de 110 × 42 mm na boca); M2 na R01 | de 31 × 17 × 56 cm (M1, 1 módulo) a 31 × 102 × 52 cm (M2, 2 módulos) |
| `savencia-gravitacional-frescatino/` | Savencia, Gravitacional Frescatino (com 4 embalagens) | 39 × 8,5 × 5 cm |
| `savencia-frame-glorifier-frescatino/` | Savencia, Frame Glorifier Frescatino (ventosas, AR de parede) | 18 × 20 cm |
| `semp-split-hw/` | SEMP, quinze peças de PDV do lançamento Split HW numa página: sete com 3D do Modo (`ilha`, `portico`, `backdrop`, `cubo`, `poster-cinta`, `berco`, `regua`) e oito montadas da arte 2D (`placa`, `topper`, `orelha`, `tapete`, `aerea`, `adam-lama`, `adam-poster-caixa`, `adam-testeira`) + `embed.html` | de 10 × 47 × 6 cm (régua) a 340 × 306 × 60 cm (pórtico) |
| `mars-snickers-display-balcao/` | Snickers, display de balcão (prisma com bandeja e 12 barras de 45 g): `ps` (PS com dobra quente) e `polionda`, numa página, montado no Blender pela mesma geometria do projeto executivo | 48 × 25,5 × 12,6 cm |
| `mars-snickers-separador-20cm/` | Snickers, separador de compras de 20 cm (R02, PS 2 mm, 5 barras de ~100 x 30 mm), montado em three.js pela faca do usuário (`tools/snickers20/build.html`), com apresentação em `apresentacao/` (montar, desmontar, abastecido, vazio) e executivo em `tools/snickers20/executivo.py` | 18,97 × 17,14 × 12,99 cm |
| `pokemon-pecas-pdv/` | Pokémon, peças de PDV da Jornada do Treinador: três com 3D do Modo (`?modelo=cubo`, `balcao`, `clipstrip`) | de 17 × 1 × 91 cm (clip strip) a 67 × 57 × 59 cm (display de balcão) |
| `pokemon-brandwall-epic-liberdade/` | Pokémon, Brandwall da Epic Game Liberdade (POK-26-007): base em meia-lua, 5 totens com cúpulas de acrílico, proteção perimetral em acrílico cristal e parede em camadas (planta, Charmander, flores), montado no Blender pelo modelo do projeto executivo, luz assada com as artes fora do atlas | 309 × 376 × 188 cm |
| `lactalis-president-displays-parmesao/` | Lactalis, 3 displays de chão Président Parmesão (`?modelo=pr01`, `pr03`, `pr04`), gerados da fonte do executivo (`~/president-displays-parmesao`), luz assada, embalagens reais fora do atlas. O `pr02` (Champanhe e Acrílico) saiu da proposta; os arquivos ficam no histórico do git | 140 × 40 × 30 cm |
| `arcor-7belo/` | Arcor, 7Belo: 15 peças de PDV (leves, médias e pesadas) numa página, 3D e arte do ChatGPT | de 15 x 15 cm (wobbler) a 400 x 320 cm (fachada) |
| `arcor-butter-toffees/` | Arcor, Butter Toffees: 15 peças de PDV (leves, médias e pesadas) numa página, 3D e arte do ChatGPT | de 15 x 15 cm (wobbler) a 400 x 320 cm (fachada) |
| `arcor-rocklets/` | Arcor, Rocklets: 15 peças de PDV (leves, médias e pesadas) numa página, 3D e arte do ChatGPT | de 15 x 15 cm (wobbler) a 400 x 320 cm (fachada) |
| `arcor-tortuguita/` | Arcor, Tortuguita: 15 peças de PDV (leves, médias e pesadas) numa página, 3D e arte do ChatGPT | de 15 x 15 cm (wobbler) a 400 x 320 cm (fachada) |
| `codice-displays/` | Códice, oito displays numa página (`?modelo=essencial`, `sense`, `media`, `ilha`, `painel`, `vitrine`, `categoria`, `multiuso`) | medidas de referência, de 195 × 74 × 52 cm a 202 × 104 × 55 cm |
| `codice-display-universal/` | Códice, Display Universal (projeto NEO001): seis configurações do mesmo módulo (`?modelo=torre`, `duplo`, `ilha`, `ilha-frentes`, `baixa`, `baixa-aereo`), três exemplos de marca (`lacta`, `bis`, `pedigree-whiskas`) e o módulo inteligente da base (`brain`) | de 20 × 13 × 5 cm (módulo inteligente) a 112 × 112 × 170 cm (ilha de 4 módulos) |
| `ngv-displays/` | NGV, campanha **displays NGV** (Display Universal, projeto NEO001): um módulo por marca (`?modelo=vitalitabs`, `dellares`, `bellafio`, `savedent`) e a ilha de quatro módulos com as quatro marcas (`ilha`) | 62 × 65 × 170 cm (módulo) e 112 × 112 × 170 cm (ilha) |
| `ngv-display-farma/` | NGV, **Display Universal Farma** (NEO001, canal farma): módulo de 118 cm com gancheiras abastecidas Bellafio (`?modelo=farma-bellafio`) e o Display Universal de 170 cm para comparar (`universal-bellafio`, cópia do módulo de `ngv-displays/` com as costas em preto fosco). Montado do Modo pelo `ar_build.py` do Modo Cleitinho (PBR, sem luz assada) | 118 × 60 × 31 cm |
| `cepera-enxoval/` | Cepêra, enxoval Mostarda com Mel (CEP001): quatro peças numa página (`?modelo=ilha`, `maior`, `satelite`, `faixa`) e o enxoval completo num corredor (`enxoval`). Caminho PBR como o PDV leve Bombril (papelão, polionda e PS impressos, `tone-mapping="neutral"`), GLB e USDZ do Blender | ilha 52 × 36 × 142 cm, maior 75 × 36 × 155 cm, satélite 75 × 46 × 152 cm, faixa em módulo de gôndola de 1 m, enxoval 2,8 × 1,6 × 1,8 m |
| `bombril-pdv-leve-<marca>/` | Bombril, PDV leve (BOM002): uma página por marca (`aco`, `sint`, `limpol`, `monbijou`, `qlustro`, `kalipto`, `sapolio`), com 8 ou 9 peças cada (`?modelo=testeira`, `stopper`, `regua`, `wobbler`, `adesivo`, `display-chao`, `display-balcao`, `mobile`, `clipstrip`); material real (PBR), não assado | de 100 × 4 cm (régua) a 50 × 40 × 179 cm (display de chão) |
| `3maos-display-balcao/` | 3 Mãos, Display de balcão (polionda ou papelão, 3 peças numa faca): apresentação em `apresentacao/` com giro 360, abastecido, explodido e executivo | 29,6 × 21 × 16,3 cm |
| `diageo-ketelone-botanical/` | Diageo, Ketel One Botanical: 5 peças de PDV numa página (`?modelo=p01` … `p05`), do Blender com material real (PBR), peças vazias, folhagem congelada e reduzida (`DIA001-ketelone/scripts/ar_export.py`) | de 54 × 24 × 58,5 cm (glorifier de balcão) a 122 × 46 × 223 cm (display garrafa maior) |
| `bordon-alta-proteina/` | Friboi, Bordon Alta Proteína (FRI002): seis peças numa página (`?modelo=capa`, `ilha`, `chao`, `gravit`, `degrau`, `balcao`), peças vazias, GLB e USDZ gerados direto da geometria do projeto no MODO (`ar_geo.py` do Modo Cleitinho: PBR, sem luz assada) | de 32 × 46 × 36 cm (display de degraus) a 121 × 101 × 129 cm (capa pallet) |
| `savencia-polenghi-profissional/` | Savencia, Polenghi Profissional (SAV044): display de chão de polionda para os cremes de 1 L (`?modelo=chao`), vazio, GLB e USDZ exportados do Blender da R03 aprovada (PBR, texturas até 2048) | 42,4 × 32 × 159,7 cm |
| `fini-display-universal/` | Fini, Display Universal: quatro displays numa página (`?modelo=torre-impressa`, `torre-led`, `ilha-impressa`, `ilha-led`), abastecidos, com a placa de LED trocando de sabor sozinha; GLB e USDZ do Blender (PBR, `fini-display-universal/fonte/3d/ra.py`) | torre 62 × 65 × 170 cm; ilha 111 × 112 × 170 cm |
| `ferrero-trade-2027/` | Ferrero Rocher, tabletes (FER001, Trade 2027): quatro peças pesadas numa página (`?modelo=ponta`, `chao`, `ilha`, `balcao`), vazias, GLB e USDZ gerados direto da cena JSON do MODO por `_SCRIPTS-MODO/ar_ferrero.py` no Drive do job (Python puro, sem MODO nem Blender: PBR, faces côncavas por ear clipping, USDZ em usda alinhado em 64 bytes) | de 33 × 31 × 35 cm (display de balcão) a 310 × 170 × 243 cm (ilha com adesivo de chão) |

> **Códice:** não havia arquivo 3D dos displays. Os modelos foram montados em three.js a partir dos renders
> do deck comercial, com as texturas desenhadas em canvas (logotipo, painel perfurado, tela do pacote Media).
> Para refazer: `tools/codice/build.html` grava `.work/codice/raw-<id>.glb` → `prepare-glb.mjs` para
> `codice-displays/<id>.glb` → `tools/usdz.html?slug=codice-displays&file=<id>` + `usdz-compact.py` →
> `tools/codice/shots.html` (posters) → `tools/codice/og.html` (miniatura; o `capture.html` com oito modelos
> fica ilegível). As medidas são de referência, não de fabricação.

> **Display de balcão Snickers:** não havia 3D. A peça foi redesenhada para fabricação num modelo paramétrico
> (`~/snickers-display-triangular/ferramentas/modelo.py`) que gera o projeto executivo (DXF/PDF), a arte nos
> planificados e a cena do Blender (`blender_cena.py --modo=ar`). Luz assada com `tools/bake` em modo `--blend`.
> **Pegadinha:** produto com logo pequeno (as 12 barras) no atlas pequeno de 2048 sai com o logo borrado. As barras
> continuam na cena do bake (a sombra delas fica gravada no display), mas saem do atlas antes do `export.py`
> (`tira_barras.py`) e voltam no GLB com a textura original da embalagem e um escurecimento por fila (`ar_barras.py`).
> Roteiro completo: `ferramentas/ar_pipeline.sh <ps|polionda>`. Miniatura: `capture.html?...&rotulo=Versões`
> (quando os modelos são versões e não tamanhos).

> **Brandwall Pokémon (Epic Game Liberdade):** cena montada no Blender pelo modelo do executivo
> (`~/pokemon-brandwall-epic-liberdade/ferramentas/blender_cena.py --modo=ar`). As faces de arte (parede, moldura,
> recortes, logo, faixa) ficam em objetos `ARTEOBJ_*` e NÃO entram no atlas: `ar_luz_arte.py` assa a luz difusa pela
> UV da própria arte e multiplica pela arte em alta (fica nítida e com a sombra dos recortes); `ar_repoe.py` junta isso
> ao `assado.glb` com o acrílico em transmissão (opacidade 8% no USDZ, `ar_usdz.py`). Roteiro: `ferramentas/ar_pipeline.sh`.
> **Pegadinhas:** o `prep.py` põe o HDR com força 1, então o pipeline passa um HDR já multiplicado por 0,3 (o mesmo
> mundo do render) e a cena leva a mesma exposição do render; sem isso a luz média passava de 3 e a arte desbotava.
> Piso só para o bake como CURVA 2D (o `prep.py` só junta MESH e o `export.py` descarta o resto): sem ele o cone creme,
> virado para baixo, ficava cáqui. Salvar o `.blend` com `relative_remap=False`: pelo atalho do HD o caminho relativo
> das imagens quebrava (imagem 0 x 0 no bake).

> **Display Universal da Códice (NEO001):** veio do Modo, nove `.lxo` da pasta AR do Drive do projeto, montados
> com `tools/modo/auto_lxo.py` (configs em `.work/universal/`, `gen.py` gera os `ar.json`). Escala 0,03532 m por
> unidade, confirmada pelo boneco `Sandrinha` (1,69 m). Artes: seis PSD de 8533 × 8533 px na pasta `TEXTURAS` do
> Drive, convertidos com `tools/psd_composto.py` (o do Pedigree tem 1,34 GB). Cada modelo vira dois GLB: o da web
> com `--no-verso` + `tools/bake/compacta-glb.mjs <ent> <sai> 1 0` (quantiza; a ilha cai de 18 para 8,7 MB) e o do
> USDZ com verso, pelo `usdz.html`. Miniatura própria em `tools/codice/og-universal.html`.
> O `brain` (a caixa eletrônica da base, 20 × 13 × 5 cm) sai do `3D-DISPLAY-UNIVERSAL-BRAIN.lxo`, que traz a cena
> inteira: só a camada 2 é a caixa (`excluir_camadas` com todas as outras).
> **Pegadinhas:** os arquivos de marca (`LACTA`, `BIS`, `PEDIGREE-WHISKAS`) trazem camadas visíveis de sobras de
> montagem fora da ilha (uma testeira solta no ar, painéis no chão): `"excluir_camadas": [3, 4, 7, 8]` no config,
> senão o modelo sai com 157 × 177 × 199 cm em vez de 111 × 112 × 170. As réguas de preço são acrílico
> (`Transparência`, alfa 0,1) com a arte atrás: no Workbench parecem cinza, mas no model-viewer e no Quick Look
> saem azuis, como no render do cliente.

> **Material procedural do Blender (madeira do módulo Panasonic):** não existe no glTF, então o export cru
> sai branco. Para esses casos o `prep.py` aceita `--blend=CENA.blend` e assa a cor direto da cena original
> (malhas reais e locais, luzes dentro do próprio arquivo). Antes disso, na cena: soltar filhos de vazios de
> instância (senão o glTF os coloca longe do módulo), `duplicates_make_real` e `make_local`.

> **Arquivo do Modo (.lxo), como o clip strip da Savencia:** o Blender não abre `.lxo`. A geometria foi lida
> direto do arquivo (formato IFF parecido com o LWO: `PNTS`, `POLS`, `PTAG`, `VMAP/VMAD`), com o Z invertido,
> e montada no Blender por script. Cuidado: a cena pode trazer malhas escondidas de outros projetos
> (canal `visible` = `allOff`), e texturas com projeção cúbica ignoram o UV (refazer como projeção planar).

## Gôndola com bandejas aramadas: o que aprendemos nas peças de PDV da Panco

Quatro `.blend` (Blender 5.2, metros: ilhas de 1 e 2 paletes, módulos cabeceira e central) e dois `.lxo` do Mauricio
(cubos e pórtico, montados com `auto_lxo.py`). Roteiro em `.work/panco/` (`pre.py`, `imp.py`, `normais.py`, `run.sh`, `fin.sh`).
Os seis passam pelo mesmo caminho: `pre.py` → `prep_blend.py --atlas-arte=3 --refazer-uv-abaixo=0.05` → `normais.py` → `bake.py --luz-px=2048`.

1. **Cena sem luz** (mundo cinza escuro, ACES): o `pre.py` põe o HDR de estúdio `interior.exr` e Filmic High Contrast 0,5,
   igual ao `prep.py` com GLB. Os `.lxo` entram pelo mesmo caminho (`imp.py` importa o `raw.glb` e separa por material).
2. **Atlas de arte próprio** (`--atlas-arte`): com milhares de ilhas de arame a cobertura do atlas comum cai para 12% e a
   arte lateral de 1,24 m ficava com ~700 px. As peças com imagem vão para atlas de 4096 só delas (70 a 80% de cobertura).
   Na estrutura de arame o recorte em grade e o Lightmap Pack picotam a luz em triângulos: `--refazer-uv-abaixo=0.05` mantém o Smart UV.
3. **Normal para dentro** em painéis do projeto: no Cycles não aparece, mas a luz assada sai preta (só 6% do atlas de arte
   recebia luz). `normais.py` recalcula para fora em cada peça do atlas antes do bake.
4. **Arte sem fundo** (testeira do módulo central: a face da arte e as bordas, sem a de trás): o verso mostrava a arte
   espelhada. O `pre.py` fecha com uma face de PS cru na espessura da peça.
5. Instâncias de coleção (bandejas aramadas, base de gôndola) e curvas viram malha na captura do `prep_blend`; o `pre.py`
   só deixa as curvas com 8 lados por arame e reduz os parafusos `Bolt` (5,5 mil triângulos cada) a 6%.

## Como publicar um display novo

Pré-requisitos (uma vez): `cd tools && npm install`. O resto já vem no macOS (`usdzip`, `usdchecker`, `swift`) e no Chrome instalado.

1. **Exportar do Blender em .glb**, com a escala em metros (1 unidade = 1 m).
2. **Preparar o modelo** (a frente do display tem de ficar em +Z; teste `--rotate-y=0/90/180/-90`):
   ```bash
   node tools/prepare-glb.mjs "$HOME/Downloads/ARQUIVO.glb" <pasta>/display.glb --rotate-y=90
   ```
   O script mostra as medidas finais. Confira com o projeto antes de seguir.
3. **Subir o servidor local**: `python3 tools/serve.py` (porta 8833).
4. **Gerar o USDZ do iPhone** e validar:
   ```bash
   node tools/run-page.mjs "http://localhost:8833/tools/usdz.html?slug=<pasta>"
   python3 tools/usdz-compact.py <pasta>/display.usdz
   usdchecker --arkit <pasta>/display.usdz
   swift tools/render-usdz.swift <pasta>/display.usdz /tmp/vistas.png   # confere no motor da Apple
   ```
5. **Copiar a página**: `famosa-display-maromba/index.html` → `<pasta>/index.html` e trocar
   cliente, nome, medidas, `og:url`, `og:image` e `<title>`.
6. **Gerar a imagem de carregamento e a miniatura do WhatsApp** (lê os textos da página):
   ```bash
   node tools/run-page.mjs "http://localhost:8833/tools/capture.html?slug=<pasta>"
   ```
7. **QR code para apresentações** (PNG em alta): `node tools/qr-png.mjs <pasta>` → `<pasta>/qr.png`.
8. Commit e push na `main`. O Pages publica em ~1 minuto.

**Atualizando um display que já existe:** repita os passos 2, 4 e 6 e suba o `?v=N` de `display.glb`,
`display.usdz`, `poster.webp` e `og.jpg` no `index.html` — sem isso, celulares que já abriram o link
continuam vendo o modelo antigo por um tempo (cache).

## Arquivo do Modo (.lxo) — o que aprendemos no Display PP Polenguinho

Scripts em `tools/modo/`. **Use `build_lxo.py` (genérico, por arquivo de configuração JSON)** — exemplos em
`.work` dos projetos do Frescatino: malhas visíveis com transformação e cópias (`meshInst`), texturas por localizador no
espaço local da malha, cores/transparência por grupo, bordas finas brancas, verso das artes e `decimar` por malha.
Descobrir o que entra: itens `mesh` com `visible` diferente de `allOff`/`off` (a ordem dos itens `mesh` = ordem das camadas),
transformações nos itens `translation`/`scale` ligados a cada malha, e cópias em `meshInst` (link `source`).
Polígonos `PSUB`/`SUBD` (subdivisão, ex.: ventosas) leem igual a `FACE` (usa-se a malha de controle). Peça de parede/vitrine:
`ar-placement="wall"` na página. `build_display_pp.py` fica como exemplo do primeiro caso.

1. **Contagem de vértices do POLS em 16 bits cheios.** O LWO usa 10 bits (máx. 1023). No .lxo polígonos grandes
   (painel com recortes) passam disso; ler com máscara `&0x3ff` desalinha tudo e embaralha forma e materiais.
   Conferência: o total de polígonos tem de bater com o maior índice do `PTAG MATR` + 1 e o bloco tem de fechar exato.
2. **Material por grupo:** máscara (`mask`) → canal texto `ptag <nome>` (fica em `CHNS`, não em `CHAN`).
   Imagem: `imageMap` → `shadeLoc` aponta para o `txtrLocator` (projType, eixo) e para o `videoStill` (caminho do arquivo).
3. **Projeção cúbica:** posição e escala do localizador ficam nos itens `translation`/`scale` ligados a ele;
   UV = (coordenada − posição) / escala + 0,5. No Modo z = −z do arquivo. Orientar a arte pelo lado de fora da peça
   (frente −Y do Blender, laterais ±X), senão o texto sai espelhado.
4. **Planos de uma face só com arte** (laterais, testeira): criar o verso explícito 1 mm para dentro (azul liso ou a arte
   do verso) e marcar o material com backface culling, para o `prepare-glb` não duplicar de novo.
5. **Renders de conferência no Workbench:** material sem imagem aparece com a *cor de viewport* (`diffuse_color`),
   não a do nó — preencha as duas, senão parece que a peça está cinza.
6. Produtos replicados (camada `Point Cloud` + `replicator`) ficam de fora: o AR mostra o display vazio, como nos renders.

## Montador automático do .lxo: o que aprendemos nas peças SEMP Split HW

`tools/modo/auto_lxo.py` lê a árvore de shaders do próprio .lxo (máscara por `ptag`, camada de imagem de cima ligada,
localizador planar/cúbico/UV com `VMAP`/`VMAD`, cores e luminosos) e só pede no config o mapa *nome da arte no Modo → imagem local*,
a escala e o que excluir. Página com as 7 peças: `semp-split-hw/` e, para incorporar em apresentação de terceiros,
`semp-split-hw/embed.html` (vitrine com todas girando ao mesmo tempo; `?peca=`, `?modo=todas`, `?escala=real`, `?fundo=transparente`).
Posters de páginas com vários modelos: `tools/posters.html?slug=<pasta>&ids=a,b,c`.

1. **PSD com transparência:** o `sips` achata o transparente em **preto**. Quando a camada de cima da árvore sai com
   quadrados pretos, a arte completa costuma ser a camada de baixo (ex.: `UV-Cubo.psd`, `UV-Pórtico.psd`, `Régua-Frente.psd`).
   Conferir cada textura convertida antes de montar.
2. **Sentido dos polígonos não é confiável** (o Modo renderiza os dois lados): o montador recalcula as normais e a projeção cúbica
   não depende do sinal da normal (senão aparece "OVON" no lugar de "NOVO").
3. **Escala:** as cenas do Mauricio usam 1 unidade = 3,532 cm (o split sai com 79 × 25 × 21 cm); algumas vêm em metros (cubo, régua)
   ou em centímetros (backdrop). Conferir pelo produto ou pelo `DIMS` antes do pipeline.
4. **Estrutura de tubos pesada** (backdrop, 42 mil polígonos) não cai no `prepare-glb`: `"decimar_tags": {"Black": 0.08}` no config.
5. Boneco de escala (`Sandro`) e `Shadow Catcher` ficam de fora.

## Peça que só existe como arte 2D: o que aprendemos nas peças SEMP Split HW

`tools/semp/pecas2d.py` (Blender) monta a peça a partir da arte: o recorte sai da transparência do PNG
(`"mascara": "alfa"`) ou do fundo branco (`"escuro"`), com espessura real, verso e borda, painel curvo (`"curva"`),
e pode ser aplicada no produto já em 3D (o split lido do .lxo da Ilha). Config de exemplo: `.work/semp2d/pecas.json`.

1. **Medida:** o cabeçalho do PSD traz pixels e dpi (lido por *range* no Drive, sem baixar o arquivo inteiro).
   Render ou mockup a 72 dpi não serve de medida: aí a medida é estimada e isso vai escrito na página.
2. **CMYK e objeto inteligente:** `tools/psd_composto.py` lê a imagem composta de PSD/PSB RGB ou CMYK (o `sips` falha no CMYK com canal extra)
   e aceita o offset de um PSB embutido. Se o composto embutido vier em branco, `tools/semp/desentortar.py` recupera a arte
   plana do render (quadrilátero sobre fundo branco, por homografia).
3. **Peça aplicada no produto** (orelha, topper, placa, testeira): `"posicionamento": "wall"` no modelo da página
   (o `ar.js` troca `ar-placement` e a instrução) e `tools/usdz.html?...&alinhamento=vertical` no USDZ.
4. **Peça suspensa** (comunicação aérea): um quadrado invisível em z = 0 (`marco_chao`) guarda a altura real no AR;
   na página, `"camera": { "orbita", "alvo" }` no modelo evita que o banner apareça minúsculo.
5. Arte com recorte: a cor é "sangrada" para fora do recorte antes de virar JPEG, senão aparece franja escura na borda.

## Ambientes grandes (stand inteiro)

O stand da NGV veio do Blender com ~2,7 milhões de triângulos e 170 MB. O que levou a 22 MB / 417 mil:

1. **No Blender, antes de exportar** (`tools/blender-export-ambiente.py`):
   subdivisão (`SUBSURF`) em 0, `DISPLACE` desligado, `DECIMATE` nas malhas acima de 6 mil triângulos,
   imagens acima de 4096 px reduzidas (o `sharp` não abre o piso de 14 × 22 mil px). Coleções excluídas
   da view layer, luzes e câmeras ficam de fora (`use_visible`, `export_lights=False`).
2. **Preparar com limites mais duros**:
   ```bash
   node tools/prepare-glb.mjs raw.glb <pasta>/display.glb --rotate-y=-90 \
     --max-texture=2048 --max-texture-data=1024 --max-tri=1500 --simplify-error=0.02
   ```
   `--max-texture-data` reduz só normal/rugosidade/metal (a arte das paredes continua em 2048).
3. **Escala livre** (`ar-scale="auto"`): abre em tamanho real e a pinça diminui o stand (com `fixed`
   o Quick Look deixa pinçar mas volta sozinho para 100%).
4. **Modo imersivo** (só o render, sem nada do lugar real): `<pasta>/imersivo.html`, 3D em tela cheia
   com three.js (vendorizado em `vendor/three/`), sem câmera. Olha em volta pelo giroscópio do celular
   (no iPhone a permissão é pedida no toque de "Entrar"), anda com o controle na tela (W A S D no
   computador), colide com o stand por raios curtos. Usa o mesmo `display.glb` da página de AR (cache).

   **Não tente fazer imersão dentro do AR do iPhone.** Em iPhone com LiDAR, o AR Quick Look recorta
   o modelo com a geometria real (paredes, portas, pessoas) e não há parâmetro para desligar. Uma cúpula
   virtual em volta do stand não resolve: as paredes reais estão mais perto que ela e aparecem por cima.
   O parâmetro `&file=` do `usdz.html` ficou dessa tentativa (converte `<file>.glb` → `<file>.usdz`).

**Versão V4 do stand NGV (out/2026):** veio do Blender já exportado em GLB, com 469 MB e 15 milhões de
triângulos (subdivisão aplicada). Chegou a 26 MB / 620 mil triângulos (web) e 46 MB (USDZ) assim:

- `prepare-glb.mjs` com `--rotate-y=-90` e os limites do item 2 (o mesmo giro da versão anterior: a gôndola
  Brazmix fica ao fundo, à esquerda). O USDZ sai de uma segunda passada mais dura (`--max-tri=400 --simplify-error=0.05`).
- Puffs, prateleiras, base e a gancheira de arame não simplificam no `prepare-glb`: as arestas duras e as costuras
  de UV duplicam os vértices e travam o meshopt. Nelas: tirar a normal, soldar pela posição, simplificar a ~25% e
  recalcular normais suaves. A gancheira (tinta lisa) perde também o UV e fica com a cor média da textura (116 → 23 mil).
- Os quatro cabos do anel aéreo (`Vert.001`–`004`, até 6,2 m) saem: o modelo volta a ter 3,25 m e o enquadramento
  não encolhe o stand.
- Web: `compacta-glb.mjs <ent> <sai> 1 0` (só quantiza). Sem macOS, o USDZ foi compactado em Node no lugar do
  `usdz-compact.py`: PNG → JPEG e números do `.usda` arredondados (pontos e UV com 4 casas, normais com 3),
  pacote refeito sem compressão e alinhado em 64 bytes (186 → 46 MB).

## Stand do .blend com arquivos linkados: o que aprendemos no stand Alltak Revest Fácil

Cena do projetista com 5 `.blend` linkados (mostruário, balcões, mesas), assets comprados e 9,5 milhões de
triângulos. Receita completa em `.work/alltak-stand/` (`pre.py`, `prep.sh`, `finaliza.sh`). Sempre conferir o
`prep.blend` com um render do Cycles pela câmera do projetista **antes** do bake (`render_check.py`, `closeup.py`):
cada defeito abaixo só apareceu nessa comparação.

1. **Versão do Blender:** abrir com a mesma versão que salvou (`bpy.data.version`). O 5.2 fica em
   `/Volumes/hd caique becker/Mac Caique/Apps/Blender-5.2/`.
2. **Avaliar como no RENDER, não como na viewport:** o `prep_blend.py` usa um motor de render "falso" que recebe o
   depsgraph de render (esconder no render dentro de coleção linkada, modificador só de render).
3. **`new_from_object(preserve_all_data_layers=True)` reavalia os modificadores** numa cópia e erra: o boolean do
   recorte da cartela não acontece, o array de nós vai para outro lugar e o UV muda. Na captura, `False`.
   Já ao aplicar a redução (malha simples + decimate) é o contrário: sem `True` só o UV ativo é interpolado.
4. **Coordenadas que dependem do objeto** (`tools/bake/coords_originais.py`): Texture Coordinate Object e
   Generated, textura procedural sem vetor ligado e Geometry > Random Per Island (cores das cartelas) viram atributos
   gravados antes de juntar o atlas. O Random Per Island replica o algoritmo do Cycles (teste pixel a pixel: idêntico).
5. **UV de render com outro nome** (`automap`, `LayerUV_0`): o atlas junta camadas pelo nome. O UV que a peça usa no
   render passa a se chamar `UVMap` (`normalizar_uv`), senão sai folha branca e mármore sem desenho.
6. **Peça duplicada no mesmo lugar** (coleção instanciada que puxa a peça por dois caminhos): no render não aparece,
   em malha as duas se sombreiam (pontas escuras na testeira). A captura descarta duplicatas exatas.
7. **Dissolução planar em superfície curva subdividida** junta tudo em polígonos enormes e não planos (madeira
   preta e quadriculada). Com `--colapso-densidade=15000`, só peça densa (planta, ferramenta, banqueta) é reduzida;
   a redução final é do `compacta-glb` (erro limitado, não fecha furo).
8. **Caminho relativo das bibliotecas** quebra quando o `prep.blend` fica atrás de um symlink (`~/ar-75lab` aponta
   para o HD): o Cycles desenha o xadrez de imagem faltando. O `prep_blend` grava caminhos absolutos e reais.
9. **Folhagem com recorte** (`--recorte=REGEX`): atlas próprio, alfa assado (`bake.py`), textura RGBA com
   alphaMode MASK (`export.py`), `texturas-alfa.mjs` (PNG com paleta, 2048) e `opacityThreshold` no USDZ. Raleio
   por área (`--folha-tri-m2`), nunca menos que o limite por área (fronde de palmeira é uma parte só).
10. **Recorte em grade de 25 cm** (refazer UV por costuras) picota painéis curvos e o bake sai manchado:
    `--refazer-uv-abaixo=0.15`.
11. **Tamanho:** `draco-glb.mjs` no GLB da web (o model-viewer e o Scene Viewer leem Draco; o modo imersivo usa
    `vendor/three/.../DRACOLoader.js`). No USDZ, `--verso-so=BAKE_folha` no `prepare-glb` (só folha ganha verso).
12. **Peça espelhada (escala negativa) como primeira do atlas:** as outras entram com a normal para dentro e o bake de
    luz sai preto (no render o Cycles desenha o verso e esconde o defeito). O `prep_blend` aplica a matriz em cada
    malha antes de juntar (atlas com transformação identidade), invertendo a normal quando a matriz espelha.
    Para achar esse tipo de coisa: `BAKE_DEBUG=1` grava cor e luz separadas (`<atlas>_cor.npy`, `_luz.npy`).
13. **Fita de LED longa** vira ilha em laço: `--pack-forma=CONCAVE` (por caixa, o laço come o atlas). A luz assada
    usa suavização normalizada pela máscara das ilhas (o preto de fora não vaza para ilha pequena).
14. **Memória do iPhone:** cada textura 4096 ocupa ~85 MB de memória de vídeo. Com 17 atlas em 4096 o Safari do
    iPhone fechava a aba ("Um problema ocorreu repetidamente"). `texturas-web.mjs` deixa a cor em 2048 e a
    rugosidade em 512 (~400 MB): GLB de 20 MB e USDZ de 55 MB. Somar a memória de textura antes de publicar
    (o script imprime `memoria_textura_mb`; o GLB antigo do stand da NGV dá ~1,7 GB e também merece revisão).
15. **Revisão R05 (21/10)**, mais pesada (11 milhões de triângulos, 65 vasos de grama, 4 mostruários): peça
    pesada com vários materiais é separada por material antes da redução (vaso do alecrim virava dente de serra);
    peça leve muito grande (painel curvo) recebe só colapso até 20%; escala das ilhas normalizada antes de empacotar
    (folha de dracena transbordava o atlas); material de arquivo linkado ausente vira cor neutra sozinho.
    A R05 tem 6 testeiras no arquivo: no link entrou só a 2.1 (`pre.py --esconder-colecoes`).
16. O Blender às vezes trava ao abrir a cena (nó Realize Instances com relações quebradas): o `prep.sh` mata e
    tenta de novo se a cena não for avaliada em 90 s.

## Luz assada (padrão de qualidade: igual ao "Viewport Shading: Rendered" do Blender)

**Regra (Caique, 16/09/2026):** todo AR sai com a iluminação do render do Blender gravada nas texturas, não com
a luz neutra do export cru. Scripts em `tools/bake/` (Blender 5.1 em segundo plano, GPU Metal):

```bash
B=/Applications/Blender.app/Contents/MacOS/Blender; S=.work/<pasta>   # pasta de trabalho (não vai para o git)
$B -b --python tools/bake/prep.py -- --glb=ARQ.glb --luzes=ARQ_COM_LUZES.blend --saida=$S   # solda, reduz, atlas + UV
$B -b $S/prep.blend --python tools/bake/bake.py -- --luz-px=2048 --luz-amostras=1024      # bake: cor × luz + emissão
$B -b $S/prep.blend --python tools/bake/export.py                                          # $S/assado.glb (só emissão)
node tools/prepare-glb.mjs $S/assado.glb $S/web.glb --rotate-y=-90 --max-texture=4096 --max-tri=200000 --no-verso
node tools/bake/compacta-glb.mjs $S/web.glb $S/base.glb 0.5 0.002 sem-quantizar            # simplifica sem mexer nas costuras
node tools/bake/compacta-glb.mjs $S/base.glb <pasta>/display.glb 1 0                        # quantiza (web/Android)
node tools/prepare-glb.mjs $S/base.glb $S/_usdz.glb --max-texture=4096 --max-tri=500000     # com verso (iPhone)
$B -b --python tools/bake/usdz.py -- --glb=$S/_usdz.glb --usdz=<pasta>/display.usdz && usdchecker --arkit <pasta>/display.usdz
```

Na página: `tone-mapping="none"` e `exposure="1"` (as cores já saem com o Filmic da cena). Conferir sempre um render do
`assado.glb` com a mesma câmera de um render do arquivo original antes de publicar.

O que já deu errado e está resolvido nos scripts:
- **GLB chega com vértices separados** em toda quina: sem soldar, o Smart UV vira milhares de ilhas e o atlas some.
- **Redução**: primeiro dissolução planar (respeitando UV e material), depois colapso; triangular antes do UV
  (face côncava gigante quebra a área de UV). Ilhas "agulha" são refeitas por projeção no próprio plano.
- **Anéis/faixas longas** (testeira): costuras nas quinas e numa grade (1,5 / 0,5 / 0,25 m); último recurso Lightmap Pack.
  O `prep.py` mede a cobertura de UV de cada atlas e avisa.
- `correct_aspect` do Smart UV usa a proporção da imagem ativa do material (degradê 4000×200 achatou tudo): desligado.
- **Metal** sai preto no bake de cor: o `bake.py` zera o metálico antes.
- **Export**: a posição de cada atlas é gravada na geometria antes de apagar os vazios-pais do GLB importado (em duas
  fases); faces inteiras abaixo de -5 cm são removidas (sobras escondidas pelo piso fariam o modelo flutuar no AR).
- **USDZ grande**: o `usdz.html` (three.js) não aguenta cena de 1 milhão de triângulos; usar o exportador USD do Blender.
- Blender em português: achar nós pelo tipo (`BSDF_PRINCIPLED`), nunca pelo nome.

## O que o `prepare-glb.mjs` corrige

- Aplica as transformações dos objetos na geometria (escala negativa do Blender vira geometria espelhada correta).
- "Assa" as transformações de textura (`KHR_texture_transform`) nas UVs, porque o Quick Look interpreta errado.
- Transforma faces de dois lados em geometria real, com o verso recuado 1 mm. O Quick Look não desenha o verso das faces, e lado de fora e lado de dentro coincidentes brigam entre si. Malhas fechadas e opacas (ex.: melões) ficam sem verso, porque o lado de dentro nunca aparece.
- Separa a imagem usada como cor e como mapa técnico ao mesmo tempo.
- Simplifica malhas com mais de 4.000 triângulos (`--max-tri`), com erro máximo de 0,5% do tamanho delas: os melões de 18 mil triângulos viram 4 mil sem diferença visível.
- Põe a origem no centro da base (o display nasce apoiado no chão) e reduz as texturas para JPEG ≤ 2048 px.

## HDR de supermercado e peças com acrílico: o que aprendemos no Scala Flow

- `tools/hdr-supermercado.html` monta em three.js um corredor de supermercado (gôndolas, geladeiras de porta de vidro,
  luminárias tubulares, piso encerado) e grava `assets/hdr/supermercado.hdr`. Usar em `environment-image` com
  `tone-mapping="aces"`: a peça reflete a loja. Posters com o mesmo HDR: `tools/posters.html?...&env=/assets/hdr/supermercado.hdr&tm=aces&exp=1`.
- **Nunca simplificar/limpar sem comparar com o original** no mesmo ângulo (`orientation` no model-viewer para girar o bruto).
  Três defeitos que mudavam a peça e só apareceram na comparação:
  1. tirar a `NORMAL` dos painéis de arte: sem normal o `prepare-glb` não cria o verso e a arte some de um lado;
  2. o verso recuado 1 mm cobria a arte do painel vizinho: `--no-verso` no GLB da web (doubleSided resolve) e
     `--verso-offset=0` no GLB que vira USDZ (verso coincidente com ordem invertida não briga);
  3. fundir vértices (`weld`) para achar triângulos repetidos embaralha normais/UV: comparar pela posição, sem fundir
     (`tools/scala/preclean.mjs`).
- Acrílico: na web, `KHR_materials_transmission` + IOR 1,49 (vidro físico, reflete o HDR). No iPhone o Quick Look ignora
  transmissão: variante com opacidade 6% (`tools/scala/ios-acrilico.mjs`); com 12 a 14% já aparece um véu branco.
- Texturas com transparência: `--keep-alpha` no `prepare-glb` mantém PNG (o padrão achata em JPEG com fundo branco).

## PDV leve Bombril: material real (PBR) em vez de luz assada

Peças impressas (PS, papelão, vinil) com verniz localizado: o cliente pediu cor viva e o reflexo do verniz mudando
quando a peça se mexe. A luz assada (emissão) deixava a cor lavada e o reflexo parado. Aqui o GLB sai direto do
Blender com material real: arte na cor-base (resolução original, até 4096), rugosidade por acabamento, verniz como
clearcoat (`KHR_materials_clearcoat`, que o Quick Look também lê) e PET em transparência. Na página:
`environment-image="../assets/hdr/supermercado.hdr" tone-mapping="neutral" exposure="1"`.
Roteiro no projeto: `scripts/build_ar.py --pbr` (peça isolada, malha real, relevos procedurais removidos) →
`prepare-glb --no-verso` (peças são sólidas) → `compacta-glb 1 0` → `tools/bake/usdz.py --normais` → `usdz-compact.py`.
**Pegadinha:** o produto em relevo (grade 120 × 48 por frasco) dava 3,7 milhões de triângulos e USDZ de 150 MB no
display de chão com 150 frascos; reduzir a grade para ~16 × 34 e cortar as faces fora da silhueta (alfa em MASK no
recorte) leva a 265 mil triângulos e 12 MB.
