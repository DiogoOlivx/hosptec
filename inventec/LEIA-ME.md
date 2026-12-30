# HospTec - InvenTec — Inventário Tecnológico (PWA)

Aplicativo instalável (PWA) **HospTec - InvenTec** para inventário tecnológico de equipamentos
médico-hospitalares em campo, pelo celular, com leitura de QR Code e do texto impresso da etiqueta (TAG, patrimônio ou série),
registro de pendências por exceção, achados de outros setores e relatórios
em Excel (CSV) e PDF. Funciona **offline** depois da primeira abertura.

> Ideia e desenvolvimento: **Diogo Oliveira — Engenharia Clínica**

Esta é a versão genérica: **não contém dados de nenhuma instituição**.
Cada usuário importa a própria base de equipamentos. Os dados ficam
salvos apenas no aparelho de quem usa (localStorage) — nada é enviado
para servidor nenhum.

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | O aplicativo completo |
| `manifest.webmanifest` | Manifesto de instalação (nome, ícone, tela cheia) |
| `sw.js` | Service worker (funcionamento offline) |
| `icon-192.png` / `icon-512.png` | Ícones do aplicativo |
| `modelo-importacao.csv` | Planilha modelo para preencher e importar |

## Como hospedar de graça (escolha um)

A câmera (QR Code) e a instalação exigem **HTTPS** — todas as opções
abaixo já fornecem HTTPS gratuito.

### GitHub Pages
1. Crie uma conta em github.com e um repositório público (ex.: `InvenTec`).
2. Envie todos os arquivos desta pasta para o repositório
   (*Add file → Upload files*).
3. Em *Settings → Pages*, escolha a branch `main` e a pasta `/ (root)`.
4. Em 1–2 minutos o app estará em
   `https://SEU-USUARIO.github.io/InvenTec/`.

### Netlify
1. Acesse app.netlify.com e faça login.
2. Arraste esta pasta (descompactada) para a área
   *“Drag and drop your site output folder here”*.
3. Pronto: o Netlify gera um endereço HTTPS na hora.
   (Em *Site settings* dá para trocar o nome do endereço.)

### Vercel
1. Acesse vercel.com, faça login e clique em *Add New → Project*.
2. Importe o repositório do GitHub com estes arquivos
   (ou use a CLI: `npm i -g vercel` e rode `vercel` nesta pasta).
3. O deploy gera um endereço HTTPS automaticamente.

Depois de hospedar, compartilhe o link (WhatsApp, LinkedIn, QR Code
impresso etc.). Quem abrir pode instalar no celular.

## Como instalar no celular

- **Android (Chrome):** abra o link → toque em **“Instalar aplicativo”**
  (botão dentro do app) ou no menu ⋮ → *Instalar aplicativo / Adicionar
  à tela inicial*.
- **iPhone (Safari):** abra o link → toque em **Compartilhar** →
  **“Adicionar à Tela de Início”**.

## Unidades hospitalares

O aplicativo guarda **um inventário separado para cada unidade
hospitalar**, tudo no mesmo aparelho e sem misturar nada: equipamentos,
setores, etiquetas QR→TAG, ordens de serviço, marcações, achados fora do
setor, progresso e relatórios são de cada unidade. A unidade em uso
fica sempre visível no topo da tela; toque nela (ou em **Dados →
Unidades hospitalares**) para trocar, criar uma nova unidade, renomear,
arquivar uma unidade concluída (recuperável) ou excluir uma unidade —
a exclusão pede a digitação do nome exato, para nunca apagar a unidade
errada. Os relatórios Excel/PDF levam o nome da unidade no título e no
nome do arquivo.

Quem já usava o aplicativo não perde nada: o inventário existente vira
automaticamente a primeira unidade, com base, marcações, achados,
etiquetas e OS preservados, e uma cópia de segurança do formato antigo
fica guardada no aparelho. Não há nome padrão: quem ainda não definiu o
nome da unidade pode fechar a tela de cadastro e explorar o aplicativo
(inclusive com os dados de demonstração); o nome só é pedido quando
importa de verdade — ao importar dados reais, salvar uma conferência
ou exportar o relatório — e, ao cadastrar, a ação continua de onde
parou. Enquanto não cadastra, um aviso discreto no topo abre o
cadastro ao toque. Quem já tem as unidades nomeadas continua como
está, sem tela nova.

## Cópia de segurança (backup e restaurar)

Em **Dados → 5 · Cópia de segurança**: **Fazer backup** gera um
arquivo único (`inventec-backup-AAAA-MM-DD.json`) com todas as
unidades — ativas e arquivadas — equipamentos, marcações, achados
fora do setor, etiquetas QR→TAG, OS, anotações e tratativas. Salve em
Arquivos ou envie para você mesmo. **Restaurar backup** lê esse
arquivo em qualquer aparelho ou navegador: valida o formato, mostra o
resumo (unidades, equipamentos, conferidos e data) e só substitui os
dados atuais depois da sua confirmação, guardando antes uma cópia
automática dos dados que estavam no aparelho. Arquivo inválido ou de
outro aplicativo é recusado sem alterar nada, e backup de
demonstração nunca apaga um inventário real. É assim que o trabalho
feito no navegador passa para o aplicativo instalado na tela de
início, ou de um celular para outro. Nada sai do aparelho além do
arquivo que você mesmo salva ou compartilha — não há servidor.

O aplicativo lembra a data do último backup feito neste aparelho. Se
você já tem marcações e nunca fez backup — ou o último foi há **7 dias
ou mais** e houve trabalho novo desde então — aparece um aviso discreto
em **Dados → 5 · Cópia de segurança** (com um pontinho na aba Dados),
com botão direto para fazer backup. Restaurar um backup conta como
proteção atual, então o aviso não cobra logo depois de restaurar.
Quem só está explorando a demonstração não vê aviso nenhum.

## Fechamento guiado do setor

Com um setor selecionado na **Conferência**, o botão **Fechar setor —
ver resumo** mostra o fechamento daquele setor: total, conferidos
(encontrados + não encontrados), ainda sem conferir, encontrados, não
encontrados, equipamentos de outros setores encontrados ali,
equipamentos do setor encontrados em outro setor, pendências abertas
(sem tag/preventiva/calibração/TSE) e o percentual do setor. Se ainda
faltar conferir algum, o resumo avisa quantos faltam e o botão **Ver
pendentes** lista só eles. Se estiver tudo conferido, aparece **Setor
concluído** e o caminho para escolher o próximo setor. Fechar é só o
resumo — não trava nada: voltar ao setor e alterar qualquer marcação
depois continua possível.

## Registro de entrada (nome opcional)

Na primeira abertura neste aparelho/navegador, o aplicativo pergunta
**“Como você se chama?”** — nome **opcional**, com o botão **Não
informar por enquanto**. Entrar com nome ou pular registra a entrada
**uma única vez**. Só vai o nome digitado — ou
“Não informado” — e a data/hora automática do formulário: nenhum
dado do inventário sai do celular, sem e-mail, senha ou localização.
Sem internet, o registro fica pendente no aparelho e é enviado ao
abrir/voltar com internet, sem travar o uso. Quem já usava o
aplicativo vê a pergunta uma vez na abertura seguinte à atualização.
Depois, em **Dados → 6 · Seu nome (opcional)**, dá para informar ou
alterar o nome; nome novo gera um registro novo. Tocar fora da tela
na primeira vez vale como “não informar”.

## Como usar

**Primeira entrada:** cadastre o nome da unidade hospitalar e o
aplicativo leva você para **Dados**, com a sequência guiada —
importar equipamentos, etiquetas QR→TAG e OS pendentes (opcional),
marcando o que já foi feito — até o botão **Começar a conferência**.
Se preferir conhecer primeiro, feche a tela de cadastro no **✕** (ou
em **Agora não, só explorar**) e explore livremente, inclusive com os
dados de demonstração: o nome da unidade só é pedido ao importar
dados reais, salvar uma conferência ou exportar o relatório de
verdade. Quem já usa o aplicativo e já tem a unidade nomeada não vê
o guia de novo. Se você tocar em **Ocultar este guia**, ele some, mas
fica em **Dados** o botão **Mostrar guia de importação** para trazê-lo
de volta quando quiser, com os passos já feitos marcados. Cada
importação (equipamentos, etiquetas QR→TAG e OS pendentes) guarda a
**data e a hora em que foi importada**, mostradas em **Dados** e no
guia passo a passo — por exemplo, “Importado em 27/12/2026 às 21:11”.
Reimportar atualiza a data daquela base. Bases importadas antes deste
recurso aparecem como “data de importação não registrada”, sem data
inventada. As datas vão junto no backup e no cabeçalho dos relatórios.

**Tema dia/noite:** o aplicativo abre no tema do horário do aparelho —
**claro (sol) das 6h às 18h, escuro (lua) das 18h às 6h** — e troca
sozinho na virada se ficar aberto. No canto da capa há um controle
deslizante discreto: arraste para a **esquerda** para o tema claro e
para a **direita** para o escuro, ou simplesmente toque para alternar.
A escolha manual vale enquanto o aplicativo estiver aberto; na abertura
seguinte, ele volta a seguir o horário.

**Atualizações:** o aplicativo confere se há versão nova ao abrir e
ao voltar para ele. Havendo, aparece um aviso discreto **“Nova
versão disponível”**: toque em **Atualizar** para trocar na hora, ou
em **Depois** para continuar usando e atualizar mais tarde — seus
dados ficam guardados e não se perdem na troca. Se mesmo assim uma
atualização demorar a aparecer no aplicativo instalado na tela de
início, feche o aplicativo por completo (deslize para cima no
seletor de aplicativos) e abra de novo com internet.

**O fluxo de conferência é um só:** escolha o setor — a lista dele
aparece completa, sem filtro, inclusive equipamentos com TAG de outro
padrão — e aponte a câmera para o QR Code, leia o texto impresso da
etiqueta (TAG, nº de patrimônio ou nº de série) **ou** digite TAG, nº de
série ou patrimônio (a busca vale para todo o cadastro; o padrão de
TAG do setor aparece só como dica no campo vazio, sem esconder nada). Pela câmera, **Encontrado** já vem
selecionado; digitando, nada vem selecionado e você confirma. Ao marcar
**Não encontrado**, a ficha pede só a observação — sem funcionamento,
manutenções ou local, porque o equipamento não estava lá para conferir.

**Leitura do texto da etiqueta:** em **📷 Ler etiqueta → Texto da
etiqueta**, enquadre uma linha — TAG, patrimônio ou série — dentro da
moldura larga e toque em **Ler texto da etiqueta**. O aplicativo cruza
o texto lido com o cadastro: achando um único equipamento, abre a ficha;
se a leitura ficar parecida com mais de um cadastro, mostra os candidatos
para toque, sem marcar nada no escuro; se não encontrar, mostra o que leu
para correção. O leitor de texto é baixado só no primeiro uso (precisa de
internet nessa primeira vez) e depois fica guardado no aparelho — quem só
usa QR Code não carrega esse peso. O QR Code continua sendo o caminho
principal quando a TAG impressa pode estar desatualizada, porque ele
resolve para a TAG atual pelo PDF de etiquetas. A ficha
é a mesma sendo o equipamento do setor ou de outro: dados preenchidos
automaticamente, Encontrado/Não encontrado, pendências por exceção,
funcionamento, local exato e observação. Ao salvar digitando, o
aplicativo volta para a busca no mesmo setor, pronto para o próximo
— bom para transcrever anotações em papel. O último local exato de
cada setor fica como sugestão editável.

**Equipamento de outro setor:** o aplicativo avisa na hora de qual
setor ele é. Ele conta como encontrado no setor de origem, com a
indicação de onde está, e aparece no setor onde foi achado. Marque se
está ali **temporário** ou **definitivo**: o definitivo entra na
lista de transferência e já nasce com a pendência de trocar a TAG.
Em **Fora do Setor** fica a lista geral, com dois controles curtos:
**Mostrar** (Todos ou Só este setor) e **Agrupar por** (Onde está ou
Origem).

**Tratativas:** a aba reúne, por setor e no geral, as pendências
(sem tag, sem preventiva, sem calibração, sem TSE), as
transferências definitivas e a troca de TAG — tudo ticável para ir
resolvendo em paralelo. Ticar não apaga o registro da conferência:
fica o histórico, com data, e dá para filtrar pendentes e tratados.
Na mesma aba, a **fila de OS pendentes** vem da mais antiga para a
mais nova (sem data de abertura vai para o fim, sinalizada), com
filtro por setor: consulte o motivo no seu sistema pelo número da OS,
anote a situação em uma linha e marque o andamento. O aplicativo não
fecha OS nenhuma; ao reimportar, as OS que sumiram saem da fila e as
anotações das que continuam são preservadas.

1. **Dados → Importar CSV/XLSX**: carregue sua base com as colunas
   `TAG; Equipamento; Modelo; Fabricante; Setor; Nº Série; Patrimônio`
   (baixe o modelo no próprio app; o formato antigo, sem Modelo e
   Fabricante, continua aceito). Também é aceita a exportação do
   sistema de gestão com a coluna combinada **Equipamento/Setor**
   (ex.: `CARDIOVERSOR CARDIOMAX 8 (FABRICANTE) ENFERMARIA - UNIDADE 13`,
   com o setor na mesma linha ou na segunda linha da célula): o
   aplicativo separa sozinho equipamento, modelo (quando inequívoco),
   fabricante (entre parênteses) e setor, normaliza a TAG com espaços
   ao redor dos hífens e ignora os equipamentos marcados como
   inativos. Ao importar, ele mostra um resumo — equipamentos,
   setores reconhecidos, quantos sem setor/fabricante e inativos
   ignorados — para conferência antes de começar. Sem base à mão?
   Toque em **Dados de demonstração** para conhecer o app com 24
   equipamentos fictícios em 4 setores.
2. **Conferência**: filtre por setor, busque ou toque em
   **📷 Ler etiqueta**. Na ficha, marque **Encontrado / Não encontrado**,
   o funcionamento, o local exato e — só o que faltar —
   **Sem tag, Sem preventiva, Sem calibração, Sem TSE**
   (desmarcado = em dia).
3. **Achado de outro setor (automático na leitura)**: conferindo um
   setor (filtro de setor selecionado), ao ler o QR Code — ou digitar
   o código/TAG — de um equipamento cadastrado em **outro** setor, o
   app registra o achado sozinho, avisa
   *“Equipamento de outro setor — cadastrado em [origem], encontrado
   em [setor atual].”* e abre a ficha de pendências
   dele. Na tela do setor aparece a lista
   **“De outros setores — encontrados aqui: X”** (TAG,
   equipamento e setor de origem, tocável para editar). Reler o mesmo
   equipamento não duplica; se ele for lido depois em outro setor, o
   local onde foi encontrado é atualizado. O achado **não** soma ao
   total/progresso do setor onde foi encontrado: no setor de origem
   ele aparece com o selo **“Encontrado em [setor onde foi
   encontrado]”**, fora dos pendentes/não encontrados e contando como
   conferido — ou seja, não é dado como perdido. Achados também podem
   ser registrados manualmente em **Achados**, inclusive sem vínculo:
   a lista é agrupada por setor onde foi encontrado (dá para alternar
   para setor de origem), com subtotal por setor. Na ficha do achado,
   **Salvar e ler próximo** salva e abre o leitor de etiqueta, e
   **Salvar e voltar à lista** salva e volta; fechar a ficha pelo
   **✕** também salva a edição pendente. No campo **Setor onde foi
   encontrado**, toque para escolher qualquer setor da base (com
   busca) — por exemplo, registrar um equipamento que você sabe estar
   em manutenção em outro setor, sem trocar o setor selecionado na
   conferência — ou digite um outro local não cadastrado. O campo é
   obrigatório para salvar. Ao pesquisar no campo **Buscar** da
   Conferência, a busca vale para **todo o cadastro**, sem sair do
   setor selecionado: os equipamentos do próprio setor vêm primeiro,
   na lista normal, e abaixo aparece a seção **“De outros setores”**
   com os equipamentos de outros setores encontrados pela busca
   (TAG, nome, série, patrimônio ou nº da OS) — toque num deles para
   abrir o cadastro de fora do setor já vinculado e preenchido.
   TAG exata de outro setor continua aparecendo no cartão logo
   abaixo da busca, e TAG que não consta no cadastro oferece
   registro sem vínculo com o texto preenchido. O registro manual também pode ser aberto pelo
   botão **Registrar equipamento de outro setor** da aba **Fora do
   Setor**, que aproveita o texto da busca se houver. No celular, o campo **TAG** dessa ficha ocupa a
   linha inteira, para a TAG completa caber visível sem o começo sumir
   ao digitar; Nº série e Patrimônio dividem a linha de baixo.
4. **QR Code com código interno**: se o QR da etiqueta não guarda a TAG,
   importe em **Dados → Importar PDF de etiquetas** o PDF de etiquetas
   exportado do sistema de gestão. O aplicativo lê página a página
   (mostrando o progresso), decodifica o QR Code de cada etiqueta e
   relaciona o código à TAG impressa automaticamente; antes de salvar,
   ele mostra um resumo — quantas etiquetas encontrou e quantos casam
   com a base importada — e pede confirmação. Se o PDF não for
   reconhecido, nada é importado. Como alternativa, continua valendo
   importar um CSV de 2 colunas `Código;TAG`. A leitura em campo
   resolve o código para a TAG atual. Também dá para digitar o código.
5. **Ordens de serviço em aberto (opcional)**: em **Dados → Importar
   OS em aberto**, carregue a planilha exportada do sistema de gestão
   (CSV ou XLSX) com número da OS, TAG, tipo, data de abertura,
   situação, prioridade e setor — os nomes das colunas podem variar.
   Cada OS é relacionada ao equipamento pela TAG e aparece no cartão
   e na ficha (com a idade calculada da abertura); a busca também
   encontra pelo número da OS. Antes de salvar, o app mostra o
   resumo — OS importadas, quantas casaram com a base e quantas
   ficaram sem equipamento correspondente. OS fechadas/concluídas
   são ignoradas. Reimportar substitui só a lista de OS, sem tocar
   na base nem nas marcações. É só informação para o conferente:
   OS em aberto **não** marca equipamento como encontrado.
6. **Relatório**: em **Dados → Exportar**, gere o **Excel (CSV)** ou o
   **PDF** (janela de impressão — escolha “Salvar como PDF”), com
   resumo, progresso por setor, pendências, equipamentos com OS em
   aberto, os achados agrupados por setor onde foram encontrados e
   a seção “Encontrados em outro setor” agrupada por setor de origem.

Tudo é salvo automaticamente a cada toque, no próprio aparelho, e
sobrevive a fechar o aplicativo. Para zerar, use
**Dados → Limpar tudo e recomeçar**.

## Limitações honestas

- **Câmera exige HTTPS** (ou `localhost`). Abrindo o `index.html`
  direto do arquivo, o app funciona, mas sem câmera e sem instalação.
- **Importar XLSX, ler QR pela câmera e importar o PDF de etiquetas**
  usam bibliotecas via CDN (SheetJS, jsQR e PDF.js) na primeira
  abertura online; depois ficam em cache do navegador. O núcleo
  (lista, marcações, exportação CSV) funciona offline mesmo se o CDN
  falhar — para XLSX sem internet, salve a planilha como CSV.
- **PDF de etiquetas**: o reconhecimento espera o formato comum dos
  sistemas de gestão — TAG como texto e QR Code na mesma etiqueta, em
  grade. Um PDF grande (dezenas de páginas) leva alguns minutos no
  celular; o progresso é mostrado página a página. Se o formato for
  muito diferente e nada for reconhecido, o aplicativo avisa e não
  importa nada — nesse caso, use o CSV `Código;TAG`.
- **Os dados são locais por aparelho**: não há sincronização entre
  celulares nem backup automático — inclusive, o que você digita
  abrindo pelo navegador (por exemplo, dentro do Instagram) não vai
  sozinho para o aplicativo instalado na tela de início. Use
  **Dados → Cópia de segurança → Fazer backup** para guardar um
  arquivo com tudo (todas as unidades, equipamentos, marcações,
  achados, etiquetas QR, OS e tratativas) e **Restaurar backup** no
  outro lugar ou aparelho. Ao restaurar, o aplicativo mostra o resumo
  do backup antes de confirmar, avisa que substitui os dados atuais
  daquele aparelho e guarda uma cópia automática dos dados anteriores.
  Backup de demonstração não apaga inventário real. Faça backup ao
  fim de cada setor/dia, junto com o relatório.
- O PDF é gerado pela janela de impressão do navegador; o visual pode
  variar um pouco entre Android e iPhone.
