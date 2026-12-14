const S = {
  spring: "Primavera",
  summer: "Verão",
  fall: "Outono",
  winter: "Inverno",
  all: ["spring", "summer", "fall", "winter"]
};

const item = (name, detail, seasons = S.all, tags = []) => ({
  name, detail, seasons, tags
});

const bundle = (name, need, reward, items) => ({
  name, need, reward, items
});

const rooms = [
  {
    name: "Sala de Artesanato",
    color: "#72ad7a",
    reward: "Reparo da ponte ao lado da Mina, liberando a Pedreira.",
    groups: [
      bundle("Conjunto de Coleta da Primavera", 4, "30 Sementes de Primavera", [
        item("Raiz-forte selvagem", "Coleta no chão durante a primavera.", ["spring"]),
        item("Narciso", "Coleta na primavera.", ["spring"]),
        item("Alho-poró", "Coleta no chão durante a primavera.", ["spring"]),
        item("Dente-de-leão", "Coleta na primavera.", ["spring"])
      ]),
      bundle("Conjunto de Coleta do Verão", 3, "30 Sementes de Verão", [
        item("Uva", "Coleta no verão.", ["summer"]),
        item("Café de Jardim", "Encontre no chão durante o verão no ponto de coleta da Vila Pelicanos, Floresta Cinzaseiva ou região da Montanha.", ["summer"]),
        item("Ervilha-de-cheiro", "Coleta no chão durante o verão.", ["summer"])
      ]),
      bundle("Conjunto de Coleta do Outono", 4, "30 Sementes de Outono", [
        item("Cogumelo comum", "Coleta no outono.", ["fall"]),
        item("Ameixa selvagem", "Coleta no outono.", ["fall"]),
        item("Avelã", "Coleta no chão durante o outono.", ["fall"]),
        item("Amora", "Coleta no outono.", ["fall"])
      ]),
      bundle("Conjunto de Coleta do Inverno", 4, "30 Sementes de Inverno", [
        item("Raiz de inverno", "Cave o solo ou encontre pontos de artefato no inverno.", ["winter"]),
        item("Fruta de cristal", "Coleta no inverno.", ["winter"]),
        item("Inhame da neve", "Cave o solo no inverno.", ["winter"]),
        item("Açafrão", "Coleta no chão durante o inverno.", ["winter"])
      ]),
      bundle("Conjunto de Construção", 4, "Forno de Carvão", [
        item("Madeira (99)", "Corte árvores e galhos.", S.all),
        item("Madeira (99) — segunda pilha", "Entregue outra pilha de 99 madeiras.", S.all),
        item("Pedra (99)", "Quebre pedras com a picareta.", S.all),
        item("Madeira de lei (10)", "Corte troncos e tocos grandes.", S.all)
      ]),
      bundle("Conjunto de Coleta Exótica", 5, "5 Pratos de Outono", [
        item("Coco", "Colete no Deserto ou em Ginger Island.", S.all),
        item("Fruta de cacto", "Coleta no Deserto.", S.all),
        item("Cenoura de caverna", "Encontre nas Minas.", S.all),
        item("Cogumelo vermelho", "Encontre nas Minas ou na Floresta Secreta no verão e outono.", ["summer", "fall"]),
        item("Cogumelo roxo", "Encontre nas Minas ou na caverna de cogumelos.", S.all),
        item("Xarope de Ácer", "Fabrique um Coletor (nível 3 de Coleta) e instale em um Ácer. Aguarde cerca de 9 dias para coletar o xarope.", S.all),
        item("Resina de carvalho", "Fabrique um Coletor (nível 3 de Coleta) e instale em um carvalho. Aguarde cerca de 7–8 dias para coletar a resina.", S.all),
        item("Alcatrão de pinheiro", "Fabrique um Coletor (nível 3 de Coleta) e instale em um pinheiro. Aguarde cerca de 5 dias para coletar o piche.", S.all),
        item("Morel", "Coleta na Floresta Secreta durante a primavera.", ["spring"])
      ])
    ]
  },
  {
    name: "Copa (Despensa)",
    color: "#d69a32",
    reward: "Estufa restaurada na fazenda.",
    groups: [
      bundle("Conjunto de Plantações da Primavera", 4, "20 Fertilizantes de Crescimento", [
        item("Chirívia", "Sementes: compre no Armazém do Pierre ou na JojaMart. Plante na primavera; cresce em 4 dias. Colha 5 de qualidade ouro ou superior para o conjunto de qualidade.", ["spring"]),
        item("Vagem", "Sementes: compre no Armazém do Pierre ou na JojaMart. Plante na primavera; cresce em 10 dias e produz novamente a cada 3 dias. Use treliça: não é possível atravessar o cultivo.", ["spring"]),
        item("Couve-flor", "Sementes: compre no Armazém do Pierre ou na JojaMart. Plante na primavera; cresce em 12 dias. Pode formar uma colheita gigante quando plantada em área 3×3.", ["spring"]),
        item("Batata", "Sementes: compre no Armazém do Pierre ou na JojaMart. Plante na primavera; cresce em 6 dias. Às vezes rende batatas extras.", ["spring"])
      ]),
      bundle("Conjunto de Plantações do Verão", 4, "Aspersor de Qualidade", [
        item("Tomate", "Sementes: compre no Armazém do Pierre ou na JojaMart. Plante no verão; cresce em 11 dias e produz novamente a cada 4 dias.", ["summer"]),
        item("Pimenta picante", "Sementes: compre no Armazém do Pierre ou na JojaMart. Plante no verão; cresce em 5 dias e produz novamente a cada 3 dias.", ["summer"]),
        item("Mirtilo", "Sementes: compre no Armazém do Pierre ou na JojaMart. Plante no verão; cresce em 13 dias e produz novamente a cada 4 dias.", ["summer"]),
        item("Melão", "Sementes: compre no Armazém do Pierre ou na JojaMart. Plante no verão; cresce em 12 dias. Guarde 5 melões de qualidade ouro ou superior para o conjunto de qualidade.", ["summer"])
      ]),
      bundle("Conjunto de Plantações do Outono", 4, "Colmeia", [
        item("Milho", "Compre Sementes de Milho no Armazém do Pierre ou na JojaMart. Plante no verão ou outono; leva 14 dias para amadurecer e volta a produzir a cada 4 dias.", ["summer", "fall"]),
        item("Berinjela", "Sementes: compre no Armazém do Pierre ou na JojaMart. Plante no outono; cresce em 5 dias e produz novamente a cada 5 dias.", ["fall"]),
        item("Abóbora", "Sementes: compre no Armazém do Pierre ou na JojaMart. Plante no outono; cresce em 13 dias. Guarde 5 abóboras de qualidade ouro ou superior para o conjunto de qualidade.", ["fall"]),
        item("Inhame", "Sementes: compre no Armazém do Pierre ou na JojaMart. Plante no outono; cresce em 10 dias. Também pode aparecer como drop de Duggy nas Minas.", ["fall"])
      ]),
      bundle("Conjunto de Plantações de Qualidade", 3, "Pote de Conservas", [
        item("Chirívia (5)", "Entregue 5 chirívias de qualidade ouro ou irídio. Compre sementes no Armazém do Pierre, plante na primavera e colha após 4 dias.", ["spring"], ["5 unidades · ouro ou irídio"]),
        item("Melão (5)", "Entregue 5 melões de qualidade ouro ou irídio. Compre sementes no Armazém do Pierre, plante no verão e colha após 12 dias.", ["summer"], ["5 unidades · ouro ou irídio"]),
        item("Abóbora (5)", "Entregue 5 abóboras de qualidade ouro ou irídio. Compre sementes no Armazém do Pierre, plante no outono e colha após 13 dias.", ["fall"], ["5 unidades · ouro ou irídio"]),
        item("Milho (5)", "Entregue 5 milhos de qualidade ouro ou irídio. Compre sementes no Armazém do Pierre, plante no verão ou outono; cresce em 14 dias e continua produzindo.", ["summer", "fall"], ["5 unidades · ouro ou irídio"])
      ]),
      bundle("Conjunto Animal", 5, "Prensa de Queijo", [
        item("Leite grande", "Obtido de uma vaca adulta bem cuidada.", S.all),
        item("Ovo grande marrom", "Obtido de uma galinha marrom adulta.", S.all),
        item("Ovo grande branco", "Obtido de uma galinha branca adulta.", S.all),
        item("Leite de cabra grande", "Obtido de uma cabra adulta bem cuidada.", S.all),
        item("Lã", "Obtida de ovelhas ou coelhos.", S.all),
        item("Ovo de pato", "Obtido de patos adultos.", S.all)
      ]),
      bundle("Conjunto do Artesão", 6, "Barril", [
        item("Óleo de trufa", "Produzido colocando uma trufa em uma máquina de óleo.", ["spring", "summer", "fall"]),
        item("Tecido", "Produzido no tear com lã.", S.all),
        item("Queijo de cabra", "Coloque leite de cabra na prensa de queijo.", S.all),
        item("Queijo", "Coloque leite na prensa de queijo.", S.all),
        item("Mel", "Produzido por uma colmeia.", S.all),
        item("Geleia", "Coloque uma fruta na máquina de conservas.", S.all),
        item("Maçã", "Colhida de macieira no outono.", ["fall"]),
        item("Damasco", "Colhido de damasqueiro na primavera.", ["spring"]),
        item("Laranja", "Colhida de laranjeira no verão.", ["summer"]),
        item("Pêssego", "Colhido de pessegueiro no verão.", ["summer"]),
        item("Romã", "Colhida de romãzeira no outono.", ["fall"]),
        item("Cereja", "Colhida de cerejeira na primavera.", ["spring"])
      ])
    ]
  },
  {
    name: "Aquário",
    color: "#3998c5",
    reward: "Pedra brilhante removida da entrada da Mina + Peneira de Cobre do Willy.",
    groups: [
      bundle("Conjunto Peixes do Rio", 4, "30 Iscas Deluxe", [
        item("Peixe-sol", "Pesque nos rios da Vila Pelicanos ou da Floresta Cinzaseiva; 6h–19h; primavera e verão; somente em dias ensolarados.", ["spring", "summer"]),
        item("Bagre", "Pesque nos rios da Vila Pelicanos ou da Floresta Cinzaseiva; 6h–0h; primavera e outono; somente na chuva. Também aparece no Bosque Secreto em condições específicas.", ["spring", "fall"]),
        item("Alocine", "Pesque nos rios da Vila Pelicanos ou da Floresta Cinzaseiva; das 9h às 2h; primavera ou outono; somente na chuva.", ["spring", "fall"]),
        item("Truta-tigre", "Pesque nos rios da Vila Pelicanos ou da Floresta Cinzaseiva; das 6h às 19h; outono e inverno; qualquer clima.", ["fall", "winter"])
      ]),
      bundle("Conjunto Peixes do Lago", 4, "Girador Decorado", [
        item("Achigã", "Lago da Montanha; 6h–19h; todas as estações.", S.all),
        item("Carpa", "Lago da Montanha; qualquer horário; primavera, verão e outono.", ["spring", "summer", "fall"]),
        item("Peixe-gato-cabeçudo", "Pesque no Lago da Montanha; qualquer horário; todas as estações e qualquer clima.", S.all),
        item("Esturjão", "Lago da Montanha; 6h–19h; verão e inverno.", ["summer", "winter"])
      ]),
      bundle("Conjunto Peixes do Oceano", 4, "5 Totens de Teletransporte: Praia", [
        item("Sardinha", "Oceano; 6h–19h; primavera, outono e inverno.", ["spring", "fall", "winter"]),
        item("Atum", "Oceano; 6h–19h; verão e inverno.", ["summer", "winter"]),
        item("Cioba", "Oceano; 6h–19h; verão e outono com chuva.", ["summer", "fall"]),
        item("Tilápia", "Oceano; 6h–14h; verão e outono.", ["summer", "fall"])
      ]),
      bundle("Conjunto Pesca Noturna", 3, "Anel Brilhante", [
        item("Picão-verde", "Pesque no rio da Vila Pelicanos, no Lago da Montanha ou no lago da Floresta Cinzaseiva; 12h–2h; outono; somente na chuva. No inverno, pode ser pescado com um Totem de Chuva.", ["fall"]),
        item("Brema", "Pesque em rios; 18h–2h; todas as estações e qualquer clima.", S.all),
        item("Enguia", "Pesque no oceano da Praia; 16h–2h; primavera e outono; somente na chuva.", ["spring", "fall"])
      ]),
      bundle("Conjunto Covos", 5, "3 Covos", [
        item("Lagosta", "Covo colocado no oceano.", S.all),
        item("Lagostim", "Covo colocado em água doce.", S.all),
        item("Caranguejo", "Covo no oceano; também pode ser deixado por Caranguejos-pedra nas Minas.", S.all),
        item("Berbigão", "Covo no oceano ou coleta na praia.", S.all),
        item("Mexilhão", "Covo no oceano ou coleta na praia.", S.all),
        item("Camarão", "Covo colocado no oceano.", S.all),
        item("Lesma", "Covo colocado em água doce.", S.all),
        item("Caramujo", "Covo colocado em água doce.", S.all),
        item("Ostra", "Covo no oceano ou coleta na praia.", S.all),
        item("Concha", "Covo no oceano ou coleta na praia.", S.all)
      ]),
      bundle("Conjunto Peixes Especiais", 4, "5 Pratos do Mar", [
        item("Baiacu", "Pesque no oceano da Praia; 12h–16h; verão; somente em dias ensolarados.", ["summer"]),
        item("Peixe-fantasma", "Lagoas nos andares 20 e 60 das Minas.", S.all),
        item("Areinha", "Pesque no lago do Deserto Calico; 6h–20h; todas as estações. É necessário desbloquear o acesso ao Deserto pelo ônibus.", S.all),
        item("Madeirão", "Bosque Secreto ou Fazenda da Floresta; qualquer horário.", S.all)
      ])
    ]
  },
  {
    name: "Sala da Caldeira",
    color: "#d47b49",
    reward: "Carrinhos de mina reparados.",
    groups: [
      bundle("Conjunto do Ferreiro", 3, "Forno", [
        item("Barra de cobre", "Derreta 5 minérios de cobre em uma fornalha.", S.all),
        item("Barra de ferro", "Derreta 5 minérios de ferro em uma fornalha.", S.all),
        item("Barra de ouro", "Derreta 5 minérios de ouro em uma fornalha.", S.all)
      ]),
      bundle("Conjunto do Geólogo", 4, "5 Geodos de Omni", [
        item("Quartzo", "Coleta nas Minas.", S.all),
        item("Cristal de terra", "Encontre nos andares 1–39 das Minas.", S.all),
        item("Lágrima congelada", "Encontre nos andares 41–79 das Minas.", S.all),
        item("Quartzo de fogo", "Encontre nos andares 81–119 das Minas.", S.all)
      ]),
      bundle("Conjunto do Aventureiro", 2, "Anel Magnético Pequeno", [
        item("Gosma (99)", "Derrote gosmas nas Minas.", S.all),
        item("Asa de morcego (10)", "Derrote morcegos nas Minas.", S.all),
        item("Essência solar", "Obtida de monstros nas Minas.", S.all),
        item("Essência nula", "Obtida de monstros nas Minas.", S.all)
      ])
    ]
  },
  {
    name: "Mural de Recados",
    color: "#b47acb",
    reward: "+2 corações de amizade com todos os aldeões não casáveis.",
    groups: [
      bundle("Conjunto do Chef", 6, "3 Bolos Rosas", [
        item("Xarope de Ácer", "Fabrique um Coletor (nível 3 de Coleta) e instale em um bordo. Aguarde cerca de 9 dias para coletar o xarope.", S.all),
        item("Broto de Samambaia", "Coleta no Bosque Secreto durante o verão.", ["summer"]),
        item("Trufa", "Porcos encontram trufas ao ar livre; não no inverno.", ["spring", "summer", "fall"]),
        item("Papoula", "Sementes: compre no Armazém do Pierre ou na JojaMart. Plante no verão; cresce em 7 dias.", ["summer"]),
        item("Hossomaki", "Prepare na cozinha; é necessário ter a receita.", S.all),
        item("Ovo frito", "Prepare na cozinha com um ovo.", S.all)
      ]),
      bundle("Conjunto de Tinta", 6, "Máquina de Sementes", [
        item("Cogumelo vermelho", "Encontre nas Minas ou na Floresta Secreta.", ["summer", "fall"]),
        item("Ouriço-do-mar", "Coleta na praia.", S.all),
        item("Girassol", "Sementes: compre no Armazém do Pierre ou na JojaMart. Plante no verão ou outono; cresce em 8 dias.", ["summer", "fall"]),
        item("Pena de pato", "Obtida de patos adultos.", S.all),
        item("Água-marinha", "Encontre nas Minas.", S.all),
        item("Repolho roxo", "Sementes: compre no Armazém do Pierre ou na JojaMart. Plante no verão; cresce em 7 dias.", ["summer"])
      ]),
      bundle("Conjunto Pesquisa de Campo", 4, "Máquina de Reciclagem", [
        item("Cogumelo roxo", "Encontre nas Minas ou na caverna de cogumelos.", S.all),
        item("Concha de náutilo", "Coleta na praia no inverno.", ["winter"]),
        item("Esquálio", "Lago da Montanha e rios; qualquer estação.", S.all),
        item("Geodo congelado", "Encontre nas Minas, andares 41–79.", S.all)
      ]),
      bundle("Conjunto Forragem", 3, "Aquecedor", [
        item("Trigo (10)", "Sementes: compre no Armazém do Pierre ou na JojaMart. Plante no verão ou outono; cresce em 8 dias.", ["summer", "fall"]),
        item("Feno (10)", "Compre no Rancho da Marnie. Também obtenha cortando grama com a foice; para guardar feno ao cortar na fazenda, construa um Silo.", S.all),
        item("Maçã (3)", "Colha 3 maçãs de uma macieira no outono ou obtenha na Caverna da Fazenda com morcegos de fruta.", ["fall"])
      ]),
      bundle("Conjunto do Encantador", 4, "5 Barras de Ouro", [
        item("Resina de carvalho", "Fabrique um Coletor (nível 3 de Coleta) e instale em um carvalho. Aguarde cerca de 7–8 dias para coletar a resina.", S.all),
        item("Vinho", "Coloque uma fruta em um barril.", S.all),
        item("Pé de coelho", "Obtido de coelhos bem cuidados.", S.all),
        item("Romã", "Colha de romãzeira no outono.", ["fall"])
      ])
    ]
  },
  {
    name: "Cofre",
    color: "#c7a95d",
    reward: "Ônibus reparado, acesso ao Deserto de Calico.",
    groups: [
      bundle("Conjunto de 2.500 ouros", 1, "3 Bolos de Chocolate", [
        item("Pagamento de 2.500 ouros", "Pague 2.500 ouros pelo botão de contribuição.", S.all)
      ]),
      bundle("Conjunto de 5.000 ouros", 1, "30 Fertilizantes de Qualidade", [
        item("Pagamento de 5.000 ouros", "Pague 5.000 ouros pelo botão de contribuição.", S.all)
      ]),
      bundle("Conjunto de 10.000 ouros", 1, "Para-raios", [
        item("Pagamento de 10.000 ouros", "Pague 10.000 ouros pelo botão de contribuição.", S.all)
      ]),
      bundle("Conjunto de 25.000 ouros", 1, "Cristalário", [
        item("Pagamento de 25.000 ouros", "Pague 25.000 ouros pelo botão de contribuição.", S.all)
      ])
    ]
  }
];

const missingBundle = bundle("Conjunto Perdido (após concluir o Centro Comunitário)", 5, "Desbloqueia o Cinema", [
  item("Vinho (qualidade prata ou superior)", "Coloque uma fruta em um barril e aguarde; o vinho precisa ser de qualidade prata ou melhor.", S.all),
  item("Maionese de Dinossauro", "Coloque um Ovo de Dinossauro em uma Máquina de Maionese.", S.all),
  item("Fragmento Prismático", "Pode ser encontrado nas Minas, na Caverna da Caveira ou em outros locais raros.", S.all),
  item("Fruta Antiga (5, qualidade ouro)", "Entregue 5 Frutas Antigas de qualidade ouro.", S.all, ["5 unidades"]),
  item("Salmão Nulo (qualidade ouro ou irídio)", "Pesque no Pântano da Bruxa; precisa ser de qualidade ouro ou irídio.", S.all),
  item("Caviar", "Coloque Ovas de Esturjão em uma Jarra de Conserva.", S.all)
]);

const detailOverrides = {
  "Raiz-forte selvagem": "Coleta no chão durante a primavera. Procure nos caminhos da Vila Pelicanos, Floresta Cinzaseiva e Montanha; também pode aparecer na Fazenda da Floresta.",
  "Narciso": "Coleta no chão durante a primavera. Procure pela Vila Pelicanos, Floresta Cinzaseiva e Montanha; não é uma flor cultivada por sementes.",
  "Alho-poró": "Coleta no chão durante a primavera, especialmente na região da Montanha e da Floresta Cinzaseiva. Também pode ser obtido por sementes silvestres de primavera.",
  "Dente-de-leão": "Coleta no chão durante a primavera. Procure na Vila Pelicanos, Floresta Cinzaseiva e Montanha.",
  "Uva": "Coleta no chão durante o verão. Também pode ser cultivada a partir de Sementes de Uva no verão; a planta produz novamente após a primeira colheita.",
  "Ervilha-de-cheiro": "Coleta no chão durante o verão, principalmente na Vila Pelicanos, Floresta Cinzaseiva e Montanha.",
  "Cogumelo comum": "Coleta no chão durante o outono. Também pode aparecer na Caverna da Fazenda se ela tiver a opção de morcegos/frutas ou cogumelos conforme a configuração.",
  "Ameixa selvagem": "Coleta no chão durante o outono. Procure na Vila Pelicanos, Floresta Cinzaseiva e Montanha.",
  "Avelã": "Coleta no chão durante o outono. Procure nas áreas externas; também aparece ao sacudir algumas árvores no outono.",
  "Amora": "Coleta nos arbustos durante a temporada de amoras (outono, dias 8 a 11) e também pode ser encontrada no chão durante o outono.",
  "Raiz de inverno": "Use a enxada em pontos de artefato no inverno ou encontre ao cavar o solo. Também pode ser dropada por Gosmas Azuis nas Minas.",
  "Fruta de cristal": "Coleta no chão durante o inverno. Também pode ser dropada por Espíritos da Poeira nas Minas, especialmente nos andares gelados.",
  "Inhame da neve": "Use a enxada no solo durante o inverno, inclusive em pontos de artefato. Também pode ser encontrado ao cavar áreas de terra nas Minas.",
  "Açafrão": "Coleta no chão durante o inverno. Procure na Vila Pelicanos, Floresta Cinzaseiva e Montanha.",
  "Madeira (99)": "Corte árvores e galhos com o machado. Junte 99 unidades para cada pilha exigida; são duas pilhas separadas no conjunto.",
  "Madeira (99) — segunda pilha": "Corte árvores e galhos com o machado e entregue mais 99 unidades, além da primeira pilha.",
  "Pedra (99)": "Quebre pedras com a picareta na fazenda ou nas Minas até juntar 99 unidades.",
  "Madeira de lei (10)": "Corte tocos grandes e troncos com um machado aprimorado. Também pode ser obtida em alguns locais de coleta e nas Minas da Pedreira.",
  "Coco": "Colete no Deserto Calico ou na Ilha Gengibre. Também pode aparecer na loja do Oásis em condições específicas; não cresce em árvores na fazenda comum.",
  "Fruta de cacto": "Colete no Deserto Calico. Também pode ser cultivada em vasos de jardim dentro de casa ou na estufa após obter a fruta/semente.",
  "Cenoura de caverna": "Procure em caixas e barris quebráveis nas Minas ou cave pontos de artefato nas áreas subterrâneas.",
  "Cogumelo vermelho": "Procure nas Minas, na Floresta Secreta durante o verão/outono ou na Caverna da Fazenda quando houver produção de cogumelos.",
  "Cogumelo roxo": "Procure nas Minas, principalmente nos andares profundos, ou na Caverna da Fazenda com a opção de cogumelos.",
  "Morel": "Coleta na Floresta Secreta durante a primavera. Também pode aparecer na Caverna da Fazenda com a opção de cogumelos.",
  "Leite grande": "Construa um Celeiro e compre uma vaca no Rancho da Marnie. Alimente-a diariamente, deixe-a sair quando o tempo permitir e faça carinho até produzir Leite grande; use um Balde de Leite.",
  "Ovo grande marrom": "Compre uma galinha marrom no Rancho da Marnie e mantenha-a alimentada, feliz e acariciada. Ela precisa crescer e ter amizade alta para produzir Ovo grande.",
  "Ovo grande branco": "Compre uma galinha branca no Rancho da Marnie e mantenha-a alimentada, feliz e acariciada. Ela precisa crescer e ter amizade alta para produzir Ovo grande.",
  "Leite de cabra grande": "Compre uma cabra no Rancho da Marnie após construir um Celeiro aprimorado. Alimente e acaricie diariamente; use o Balde de Leite quando adulta e com amizade alta.",
  "Lã": "Obtenha de ovelhas adultas tosquiadas com Tesoura ou de coelhos bem cuidados no Galinheiro Deluxe.",
  "Ovo de pato": "Compre um pato no Rancho da Marnie após construir um Galinheiro aprimorado. Mantenha-o alimentado e feliz para produzir ovos.",
  "Óleo de trufa": "Compre um porco no Rancho da Marnie após construir um Celeiro de Luxo. Deixe-o sair em área livre quando não estiver chovendo nem no inverno; recolha a Trufa e processe em uma Máquina de Óleo.",
  "Tecido": "Coloque Lã em um Tear. Também pode ser obtido ao reciclar Jornais Encharcados na Máquina de Reciclagem ou comprado ocasionalmente no Rancho da Marnie.",
  "Queijo de cabra": "Coloque Leite de Cabra em uma Prensa de Queijo. A receita da máquina é desbloqueada no nível 6 de Agricultura.",
  "Queijo": "Coloque Leite em uma Prensa de Queijo. A receita da máquina é desbloqueada no nível 6 de Agricultura.",
  "Mel": "Fabrique uma Colmeia (nível 3 de Agricultura) e coloque-a ao ar livre na fazenda. Aguarde alguns dias; não colha enquanto houver flor especial próxima se quiser mel de flor, mas qualquer mel serve para o conjunto.",
  "Geleia": "Coloque qualquer fruta em uma Jarra de Conserva e aguarde alguns dias até virar geleia.",
  "Maçã": "Plante uma muda de macieira (comprada no Armazém do Pierre) no espaço 3×3 livre. A árvore adulta produz no outono; também pode vir da Caverna da Fazenda com morcegos de fruta.",
  "Damasco": "Plante uma muda de damasqueiro comprada no Armazém do Pierre. A árvore adulta produz na primavera; também pode vir da Caverna da Fazenda com morcegos de fruta.",
  "Laranja": "Plante uma muda de laranjeira comprada no Armazém do Pierre. A árvore adulta produz no verão; também pode vir da Caverna da Fazenda com morcegos de fruta.",
  "Pêssego": "Plante uma muda de pessegueiro comprada no Armazém do Pierre. A árvore adulta produz no verão; também pode vir da Caverna da Fazenda com morcegos de fruta.",
  "Romã": "Plante uma muda de romãzeira comprada no Armazém do Pierre. A árvore adulta produz no outono; também pode vir da Caverna da Fazenda com morcegos de fruta.",
  "Cereja": "Plante uma muda de cerejeira comprada no Armazém do Pierre. A árvore adulta produz na primavera; também pode vir da Caverna da Fazenda com morcegos de fruta.",
  "Peixe-sol": "Pesque nos rios da Vila Pelicanos ou da Floresta Cinzaseiva, das 6h às 19h, na primavera ou verão e somente em dias ensolarados.",
  "Bagre": "Pesque nos rios da Vila Pelicanos ou da Floresta Cinzaseiva, das 6h à meia-noite, na primavera ou outono e somente quando estiver chovendo.",
  "Alocine": "Pesque nos rios da Vila Pelicanos ou da Floresta Cinzaseiva, das 9h às 2h, na primavera ou outono e somente quando estiver chovendo.",
  "Truta-tigre": "Pesque nos rios da Vila Pelicanos ou da Floresta Cinzaseiva, das 6h às 19h, no outono ou inverno; qualquer clima.",
  "Picão-verde": "Pesque no rio da Vila Pelicanos, Lago da Montanha ou lago da Floresta Cinzaseiva, das 12h às 2h, no outono e somente na chuva. Pode ser pescado no inverno com Totem de Chuva.",
  "Brema": "Pesque em qualquer rio, das 18h às 2h, em todas as estações e qualquer clima.",
  "Enguia": "Pesque no oceano da Praia, das 16h às 2h, na primavera ou outono e somente quando estiver chovendo.",
  "cabeça-de-gato": "Pesque no Lago da Montanha em qualquer horário, durante todas as estações e em qualquer clima.",
  "Baiacu": "Pesque no Oceano da Praia, das 12h às 16h, no verão e somente em dias ensolarados.",
  "Achigã": "Pesque no Lago da Montanha, das 6h às 19h, em qualquer estação e clima.",
  "Carpa": "Pesque no Lago da Montanha em qualquer horário, durante primavera, verão ou outono. Também pode ser pescada no Bosque Secreto e nos Esgotos durante todo o ano.",
  "Esturjão": "Pesque no Lago da Montanha, das 6h às 19h, durante verão ou inverno; qualquer clima.",
  "Sardinha": "Pesque no Oceano da Praia, das 6h às 19h, durante primavera, outono ou inverno; qualquer clima.",
  "Atum": "Pesque no Oceano da Praia, das 6h às 19h, durante verão ou inverno; qualquer clima.",
  "Cioba": "Pesque no Oceano da Praia, das 6h às 19h, durante verão ou outono; somente quando estiver chovendo.",
  "Tilápia": "Pesque no Oceano da Praia, das 6h às 14h, durante verão ou outono; qualquer clima.",
  "Lagosta": "Coloque um Covo no oceano e aguarde a captura. A Lagosta é exclusiva de covos em água salgada.",
  "Lagostim": "Coloque um Covo em água doce (rio ou lago) e aguarde a captura.",
  "Caranguejo": "Coloque um Covo no oceano. Alternativamente, derrote Caranguejos-pedra nas Minas; eles podem deixar Caranguejo.",
  "Berbigão": "Coloque um Covo no oceano ou procure na praia como item de coleta.",
  "Mexilhão": "Coloque um Covo no oceano ou procure na praia como item de coleta.",
  "Camarão": "Coloque um Covo no oceano e aguarde a captura.",
  "Lesma": "Coloque um Covo em água doce (rio ou lago) e aguarde a captura.",
  "Caramujo": "Coloque um Covo em água doce (rio ou lago) e aguarde a captura.",
  "Ostra": "Coloque um Covo no oceano ou procure na praia como item de coleta.",
  "Concha": "Coloque um Covo no oceano ou procure na praia como item de coleta.",
  "Peixe-fantasma": "Pesque nas lagoas dos andares 20 ou 60 das Minas, em qualquer horário e estação. Também pode ser dropado por Fantasmas nas Minas.",
  "Areinha": "Pesque no lago do Deserto Calico, das 6h às 20h, em qualquer estação. É necessário consertar o ônibus usando os conjuntos do Cofre.",
  "Madeirão": "Pesque no lago da Floresta Secreta ou na Fazenda da Floresta, em qualquer horário e estação. A entrada da Floresta Secreta exige remover o tronco bloqueando o caminho.",
  "Barra de cobre": "Coloque 5 Minérios de Cobre e 1 Carvão em uma Fornalha; aguarde o processamento. Minério aparece nas Minas, principalmente nos andares iniciais.",
  "Barra de ferro": "Coloque 5 Minérios de Ferro e 1 Carvão em uma Fornalha. Minério aparece nas Minas, principalmente nos andares intermediários.",
  "Barra de ouro": "Coloque 5 Minérios de Ouro e 1 Carvão em uma Fornalha. Minério aparece nas Minas, principalmente nos andares profundos.",
  "Quartzo": "Encontre no chão das Minas, quebre nós de quartzo ou processe Geodos. Também pode aparecer em outros locais subterrâneos.",
  "Cristal de terra": "Encontre nos andares 1–39 das Minas, em nós de cristal de terra ou ao processar Geodos.",
  "Lágrima congelada": "Encontre nos andares 41–79 das Minas, em nós de lágrima congelada ou ao processar Geodos congelados.",
  "Quartzo de fogo": "Encontre nos andares 81–119 das Minas, em nós de quartzo de fogo ou ao processar Geodos de magma.",
  "Gosma (99)": "Derrote Gosmas nas Minas até acumular 99 unidades de Gosma. A quantidade é acumulada no inventário.",
  "Asa de morcego (10)": "Derrote Morcegos nas Minas e junte 10 Asas de Morcego.",
  "Essência solar": "Derrote Fantasmas, Cabeças de Metal e outros monstros específicos nas Minas; também pode ser comprada de Krobus em alguns dias.",
  "Essência nula": "Derrote Xamãs das Sombras ou Brutos das Sombras nas Minas; também pode ser comprada de Krobus em alguns dias.",
  "Broto de Samambaia": "Colete no Bosque Secreto durante o verão. Também aparece na Caverna da Caveira e na Ilha Gengibre em condições específicas.",
  "Trufa": "Compre um porco no Rancho da Marnie após construir um Celeiro de Luxo. Deixe-o ao ar livre em dias sem chuva; não produz no inverno nem quando está dentro do celeiro.",
  "Papoula": "Compre Sementes de Papoula no Armazém do Pierre ou na JojaMart e plante no verão. Cresce em 7 dias.",
  "Hossomaki": "Prepare na cozinha da casa aprimorada usando 1 peixe, 1 alga marinha e 1 arroz. Também pode ser comprado no Carrinho de Viagem ocasionalmente.",
  "Ovo frito": "Prepare na cozinha usando 1 Ovo. A receita é aprendida no início do jogo; também pode ser comprado no Saloon em alguns dias.",
  "Ouriço-do-mar": "Colete na praia, na área acessível após reparar a pequena ponte de madeira. Aparece como item de coleta, não precisa de vara de pesca.",
  "Girassol": "Compre Sementes de Girassol no Armazém do Pierre ou na JojaMart. Plante no verão ou outono; cresce em 8 dias.",
  "Pena de pato": "Mantenha um pato adulto feliz e alimentado em um Galinheiro aprimorado. A pena é produzida ocasionalmente conforme a amizade.",
  "Água-marinha": "Encontre nós de Água-marinha nas Minas, principalmente nos andares gelados e profundos; também pode ser obtida ao abrir Geodos congelados.",
  "Repolho roxo": "Compre Sementes de Repolho Roxo no Armazém do Pierre (a partir do segundo ano) ou no Carrinho de Viagem. Plante no verão; cresce em 9 dias.",
  "Cogumelo roxo": "Encontre nos andares profundos das Minas, na Caverna da Fazenda com cogumelos ou em pontos de coleta da Floresta Secreta conforme a estação.",
  "Concha de náutilo": "Colete na praia durante o inverno. Também pode ser recebida pelo correio de Demetrius quando a amizade estiver alta.",
  "Esquálio": "Pesque no Lago da Montanha ou nos rios, em qualquer horário e estação; qualquer clima.",
  "Geodo congelado": "Quebre Geodos Congelados encontrados nos andares 41–79 das Minas usando uma bigorna de Clint ou abra-os no Ferreiro.",
  "Trigo (10)": "Compre Sementes de Trigo no Armazém do Pierre ou na JojaMart. Plante no verão ou outono; cresce em 4 dias. Use a foice para colher.",
  "Feno (10)": "Compre no Rancho da Marnie ou corte grama na fazenda com a foice enquanto tiver um Silo. Junte 10 unidades.",
  "Maçã (3)": "Colha 3 maçãs de uma macieira adulta no outono. Plante uma muda de macieira na fazenda com espaço livre ao redor; também pode vir da Caverna da Fazenda com morcegos.",
  "Resina de carvalho": "Instale um Coletor em um carvalho adulto. A receita é desbloqueada no nível 3 de Coleta; aguarde cerca de 7–8 dias.",
  "Vinho": "Coloque qualquer fruta em um Barril e aguarde aproximadamente 7 dias. Barris são desbloqueados no nível 8 de Agricultura.",
  "Pé de coelho": "Crie coelhos em um Galinheiro de Luxo e mantenha-os alimentados e felizes; também pode ser dropado por Serpentes na Caverna da Caveira.",
  "Romã": "Plante uma muda de romãzeira comprada no Armazém do Pierre. A árvore adulta produz no outono; também pode vir da Caverna da Fazenda com morcegos.",
  "Pagamento de 2.500 ouros": "Abra o Cofre no Centro Comunitário e contribua com 2.500 ouros no painel do conjunto.",
  "Pagamento de 5.000 ouros": "Abra o Cofre no Centro Comunitário e contribua com 5.000 ouros no painel do conjunto.",
  "Pagamento de 10.000 ouros": "Abra o Cofre no Centro Comunitário e contribua com 10.000 ouros no painel do conjunto.",
  "Pagamento de 25.000 ouros": "Abra o Cofre no Centro Comunitário e contribua com 25.000 ouros no painel do conjunto.",
  "Maionese de Dinossauro": "Coloque um Ovo de Dinossauro em uma Máquina de Maionese. O ovo pode ser encontrado em artefatos, baús de pesca ou em outros locais raros.",
  "Fragmento Prismático": "É um achado raro em geodos e nós especiais, especialmente na Caverna da Caveira e em áreas perigosas das Minas; não há compra garantida em lojas comuns.",
  "Fruta Antiga (5, qualidade ouro)": "Entregue 5 Frutas Antigas de qualidade ouro. Plante Sementes Antigas; a planta cresce em 28 dias e produz novamente a cada 7 dias na primavera, verão e outono.",
  "Salmão Nulo (qualidade ouro ou irídio)": "Pesque no Pântano da Bruxa, em qualquer estação e horário. Para chegar lá, avance a missão do Mago; o peixe precisa ter qualidade ouro ou irídio.",
  "Caviar": "Coloque Ovas de Esturjão em uma Jarra de Conserva. Primeiro capture um Esturjão no Lago da Montanha no verão/inverno e crie-o em um Lago de Peixes."
};

for (const room of rooms) {
  for (const group of room.groups) {
    for (const currentItem of group.items) {
      if (detailOverrides[currentItem.name]) currentItem.detail = detailOverrides[currentItem.name];
    }
  }
}
for (const currentItem of missingBundle.items) {
  if (detailOverrides[currentItem.name]) currentItem.detail = detailOverrides[currentItem.name];
}

const STORAGE_KEY = "stardew-community-center-standard-v4";
const THEME_KEY = "stardew-checklist-theme";

let checked = loadProgress();

const roomsElement = document.getElementById("rooms");
const seasonFilter = document.getElementById("season-filter");
const themeToggle = document.getElementById("theme-toggle");
const unselectedFilter = document.getElementById("unselected-filter");

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
  } catch (error) {
    console.error("Erro ao salvar o progresso:", error);
  }
}

function key(roomIndex, groupIndex, itemIndex) {
  return `${roomIndex}-${groupIndex}-${itemIndex}`;
}

function isDone(roomIndex, groupIndex) {
  const group = rooms[roomIndex].groups[groupIndex];

  const markedItems = group.items.filter((_, itemIndex) => {
    return checked[key(roomIndex, groupIndex, itemIndex)] === true;
  }).length;

  return markedItems >= group.need;
}

function countProgress() {
  let totalBundles = 0;
  let completedBundles = 0;
  let totalItems = 0;
  let markedItems = 0;
  let requiredItems = 0;
  let completedRequiredItems = 0;
  let completedRooms = 0;

  rooms.forEach((room, roomIndex) => {
    let roomCompleted = true;

    room.groups.forEach((group, groupIndex) => {
      totalBundles++;
      totalItems += group.items.length;
      requiredItems += group.need;

      const groupMarkedItems = group.items.filter((_, itemIndex) => {
        return checked[key(roomIndex, groupIndex, itemIndex)] === true;
      }).length;
      completedRequiredItems += Math.min(groupMarkedItems, group.need);

      if (isDone(roomIndex, groupIndex)) {
        completedBundles++;
      } else {
        roomCompleted = false;
      }

      markedItems += groupMarkedItems;
    });

    if (roomCompleted) {
      completedRooms++;
    }
  });

  return {
    totalBundles,
    completedBundles,
    totalItems,
    markedItems,
    requiredItems,
    completedRequiredItems,
    completedRooms,
    totalRooms: rooms.length
  };
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;

  const dark = theme === "dark";
  if (!themeToggle) return;

  themeToggle.setAttribute("aria-pressed", String(dark));
  themeToggle.setAttribute(
    "aria-label",
    dark ? "Ativar modo claro" : "Ativar modo escuro"
  );

  themeToggle.querySelector(".theme-icon").textContent = "";
  themeToggle.querySelector(".theme-label").textContent =
    dark ? "Modo claro" : "Modo escuro";

  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {}
}

let savedTheme = "light";

try {
  savedTheme = localStorage.getItem(THEME_KEY) || "light";
} catch {}

applyTheme(savedTheme);

themeToggle?.addEventListener("click", () => {
  const currentTheme = document.documentElement.dataset.theme;
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});

function createElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  if (text !== undefined) {
    element.textContent = text;
  }

  return element;
}

function createSeasonBadges(seasons) {
  const names = {
    spring: "Primavera",
    summer: "Verão",
    fall: "Outono",
    winter: "Inverno"
  };

  const list = Array.isArray(seasons) && seasons.length ? seasons : S.all;
  const container = createElement("div", "season-badges");

  list.forEach(season => {
    if (names[season]) {
      container.appendChild(
        createElement("span", `season-badge season-${season}`, names[season])
      );
    }
  });

  return container;
}

function renderMissingBundle(showUnselectedOnly) {
  const visibleItems = missingBundle.items
    .map((currentItem, itemIndex) => ({ currentItem, itemIndex }))
    .filter(({ itemIndex }) =>
      !showUnselectedOnly || checked[key("missing", 0, itemIndex)] !== true
    );

  if (visibleItems.length === 0) {
    return;
  }

  const section = createElement("section", "room missing-bundle-room");
  const heading = createElement("h2", "room-title", "Conjunto Perdido — Cinema");
  heading.style.color = "#b47acb";

  const markedCount = missingBundle.items.filter((_, itemIndex) =>
    checked[key("missing", 0, itemIndex)] === true
  ).length;
  const completed = markedCount >= missingBundle.need;

  const progressLabel = createElement("div", "room-progress-label");
  progressLabel.append(
    createElement("span", "", "Progresso do conjunto perdido"),
    createElement("span", "", `${markedCount}/${missingBundle.need} necessários`)
  );

  const track = createElement("div", "room-track");
  const fill = createElement("div", "room-fill");
  fill.style.backgroundColor = "#b47acb";
  fill.style.width = `${Math.min(100, (markedCount / missingBundle.need) * 100)}%`;
  track.appendChild(fill);

  const reward = createElement("p", "group-reward", "Recompensa: Desbloqueia o Cinema");
  const card = createElement("article", `group-card${completed ? " completed" : ""}`);
  const header = createElement("div", "group-header");
  const titleBox = createElement("div");
  titleBox.append(
    createElement("h3", "group-title", missingBundle.name),
    createElement(
      "p",
      "group-meta",
      showUnselectedOnly
        ? `${visibleItems.length} não selecionados · ${missingBundle.items.length} opções`
        : `${markedCount}/${missingBundle.need} necessários · ${missingBundle.items.length} opções`
    )
  );

  const allCheckbox = document.createElement("input");
  allCheckbox.type = "checkbox";
  allCheckbox.checked = showUnselectedOnly
    ? visibleItems.every(({ itemIndex }) =>
        checked[key("missing", 0, itemIndex)] === true
      )
    : completed;
  allCheckbox.setAttribute(
    "aria-label",
    showUnselectedOnly
      ? "Marcar todos os itens não selecionados do Conjunto Perdido"
      : "Marcar todas as opções do Conjunto Perdido"
  );
  allCheckbox.addEventListener("change", () => {
    const itemsToUpdate = showUnselectedOnly
      ? visibleItems
      : missingBundle.items.map((_, itemIndex) => ({ itemIndex }));
    itemsToUpdate.forEach(({ itemIndex }) => {
      checked[key("missing", 0, itemIndex)] = allCheckbox.checked;
    });
    saveProgress();
    render();
  });

  header.append(titleBox, allCheckbox);
  card.append(header, reward);

  if (completed) {
    card.appendChild(createElement("div", "group-status", "Conjunto perdido concluído"));
  }

  const itemList = createElement("div", "item-list");
  visibleItems.forEach(({ currentItem, itemIndex }) => {
    const itemKey = key("missing", 0, itemIndex);
    const isChecked = checked[itemKey] === true;
    const row = createElement("div", `item${isChecked ? " completed" : ""}`);
    const label = createElement("label", "checkline");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = isChecked;
    checkbox.addEventListener("change", () => {
      checked[itemKey] = checkbox.checked;
      saveProgress();
      render();
    });
    label.append(checkbox, createElement("span", "item-name", currentItem.name));
    row.append(label, createElement("p", "item-detail", currentItem.detail));
    row.appendChild(createSeasonBadges(currentItem.seasons));

    if (currentItem.tags.length) {
      const tags = createElement("div", "item-tags");
      currentItem.tags.forEach(tag => tags.appendChild(createElement("span", "item-tag", tag)));
      row.appendChild(tags);
    }
    itemList.appendChild(row);
  });

  card.appendChild(itemList);
  section.append(heading, progressLabel, track, card);
  if (completed) {
    section.appendChild(createElement("p", "group-status", "O Cinema foi desbloqueado!"));
  }
  roomsElement.appendChild(section);
}

function render() {
  const selectedSeason = seasonFilter.value;
  const showUnselectedOnly =
    unselectedFilter?.getAttribute("aria-pressed") === "true";
  const hasActiveItemFilter =
    selectedSeason !== "all" || showUnselectedOnly;

  roomsElement.innerHTML = "";

  let visibleBundles = 0;

  rooms.forEach((room, roomIndex) => {
    const visibleGroups = room.groups
      .map((group, groupIndex) => {
        const visibleItems = group.items
          .map((currentItem, itemIndex) => ({
            ...currentItem,
            itemIndex
          }))
          .filter(currentItem => {
            const matchesSeason = selectedSeason === "all" ||
              currentItem.seasons.includes(selectedSeason);
            const matchesProgress =
              !showUnselectedOnly ||
              checked[key(roomIndex, groupIndex, currentItem.itemIndex)] !== true;
            return matchesSeason && matchesProgress;
          });

        return {
          group,
          groupIndex,
          visibleItems
        };
      })
      .filter(entry => entry.visibleItems.length > 0);

    if (visibleGroups.length === 0) {
      return;
    }

    visibleBundles += visibleGroups.length;

    const totalBundles = room.groups.length;

    const completedBundles = room.groups.filter(
      (_, groupIndex) => isDone(roomIndex, groupIndex)
    ).length;

    const section = createElement("section", "room");

    const heading = createElement("h2", "room-title", room.name);
    heading.style.color = room.color;

    const progressLabel = createElement("div", "room-progress-label");

    const labelLeft = createElement(
      "span",
      "",
      "Progresso da sala"
    );

    const labelRight = createElement(
      "span",
      "",
      `${completedBundles}/${totalBundles} conjuntos`
    );

    progressLabel.append(labelLeft, labelRight);

    const track = createElement("div", "room-track");
    const fill = createElement("div", "room-fill");

    fill.style.backgroundColor = room.color;
    fill.style.width =
      `${(completedBundles / totalBundles) * 100}%`;

    track.appendChild(fill);

    const reward = createElement(
      "p",
      "group-reward",
      `Recompensa da sala: ${room.reward}`
    );

    section.append(
      heading,
      progressLabel,
      track,
      reward
    );

    visibleGroups.forEach(({ group, groupIndex, visibleItems }) => {
      const completed = isDone(roomIndex, groupIndex);

      const markedCount = group.items.filter((_, itemIndex) => {
        return checked[key(roomIndex, groupIndex, itemIndex)] === true;
      }).length;
      const visibleMarkedCount = visibleItems.filter(currentItem => {
        return checked[key(roomIndex, groupIndex, currentItem.itemIndex)] === true;
      }).length;

      const card = createElement(
        "article",
        `group-card${completed ? " completed" : ""}`
      );

      const header = createElement("div", "group-header");
      const titleBox = createElement("div");

      const title = createElement(
        "h3",
        "group-title",
        group.name
      );

      const meta = createElement(
        "p",
        "group-meta",
        !hasActiveItemFilter
          ? `${markedCount}/${group.need} necessários · ${group.items.length} opções`
          : showUnselectedOnly
            ? `${visibleItems.length} não selecionados · ${visibleItems.length}/${group.items.length} opções exibidas`
            : `${visibleMarkedCount} marcados nesta estação · ${visibleItems.length}/${group.items.length} opções exibidas`
      );

      titleBox.append(title, meta);

      const groupCheckbox = document.createElement("input");
      groupCheckbox.type = "checkbox";
      const allVisibleChecked = visibleItems.every(currentItem =>
        checked[key(roomIndex, groupIndex, currentItem.itemIndex)] === true
      );
      groupCheckbox.checked =
        hasActiveItemFilter ? allVisibleChecked : completed;
      groupCheckbox.indeterminate =
        hasActiveItemFilter &&
        visibleMarkedCount > 0 &&
        !allVisibleChecked;

      groupCheckbox.setAttribute(
        "aria-label",
        !hasActiveItemFilter
          ? `Marcar todas as opções de ${group.name}`
          : showUnselectedOnly
            ? `Marcar todos os itens não selecionados de ${group.name}`
            : `Marcar todos os itens exibidos de ${group.name}`
      );

      groupCheckbox.addEventListener("change", () => {
        const itemsToUpdate = hasActiveItemFilter
          ? visibleItems
          : group.items.map((_, itemIndex) => ({ itemIndex }));

        itemsToUpdate.forEach(({ itemIndex }) => {
          checked[key(roomIndex, groupIndex, itemIndex)] = groupCheckbox.checked;
        });

        saveProgress();
        render();
      });

      header.append(titleBox, groupCheckbox);

      const rewardLine = createElement(
        "p",
        "group-reward",
        `Recompensa: ${group.reward}`
      );

      card.append(header, rewardLine);

      if (completed) {
        const status = createElement(
          "div",
          "group-status",
          "Conjunto concluído"
        );

        card.appendChild(status);
      }

      const itemList = createElement("div", "item-list");

      visibleItems.forEach(currentItem => {
        const itemIndex = currentItem.itemIndex;
        const itemKey = key(roomIndex, groupIndex, itemIndex);

        const isChecked = checked[itemKey] === true;

        const row = createElement(
          "div",
          `item${isChecked ? " completed" : ""}`
        );

        const label = createElement("label", "checkline");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = isChecked;

        checkbox.addEventListener("change", () => {
          checked[itemKey] = checkbox.checked;
          saveProgress();
          render();
        });

        const name = createElement(
          "span",
          "item-name",
          currentItem.name
        );

        label.append(checkbox, name);

        const detail = createElement(
          "p",
          "item-detail",
          currentItem.detail
        );

        row.append(label, detail);
        row.appendChild(createSeasonBadges(currentItem.seasons));

        if (currentItem.tags.length > 0) {
          const tags = createElement("div", "item-tags");

          currentItem.tags.forEach(tagText => {
            const tag = createElement(
              "span",
              "item-tag",
              tagText
            );

            tags.appendChild(tag);
          });

          row.appendChild(tags);
        }

        itemList.appendChild(row);
      });

      card.appendChild(itemList);
      section.appendChild(card);
    });

    roomsElement.appendChild(section);
  });

  renderMissingBundle(showUnselectedOnly);

  const {
    totalBundles,
    completedBundles,
    totalItems,
    markedItems,
    requiredItems,
    completedRequiredItems,
    completedRooms,
    totalRooms
  } = countProgress();

  const percentage = requiredItems === 0
    ? 0
    : Math.round((completedRequiredItems / requiredItems) * 100);

  const missingMarked = missingBundle.items.filter((_, itemIndex) =>
    checked[key("missing", 0, itemIndex)] === true
  ).length;

  document.getElementById("overall-count").textContent =
    `${completedRooms}/${totalRooms} salas`;

  document.getElementById("overall-bar").style.width =
    `${percentage}%`;

  document.getElementById("overall-percent").textContent =
    `${percentage}%`;

  document.getElementById("overall-detail").textContent =
    `${completedBundles}/${totalBundles} conjuntos padrão concluídos · ${markedItems}/${totalItems} itens marcados · Conjunto perdido: ${missingMarked}/5`;

  const descriptions = {
    all: showUnselectedOnly
      ? "Exibindo apenas itens não selecionados dos conjuntos padrão."
      : "Exibindo todos os itens dos conjuntos padrão.",
    spring: showUnselectedOnly
      ? "Exibindo apenas itens não selecionados disponíveis na primavera."
      : "Exibindo itens disponíveis na primavera.",
    summer: showUnselectedOnly
      ? "Exibindo apenas itens não selecionados disponíveis no verão."
      : "Exibindo itens disponíveis no verão.",
    fall: showUnselectedOnly
      ? "Exibindo apenas itens não selecionados disponíveis no outono."
      : "Exibindo itens disponíveis no outono.",
    winter: showUnselectedOnly
      ? "Exibindo apenas itens não selecionados disponíveis no inverno."
      : "Exibindo itens disponíveis no inverno."
  };

  document.getElementById("filter-description").textContent =
    descriptions[selectedSeason];

  document.querySelector(".congratulations")?.remove();

  if (completedRooms === totalRooms) {
    const congratulations = createElement(
      "div",
      "congratulations"
    );

    const title = createElement(
      "strong",
      "",
      "PARABÉNS!"
    );

    const message = createElement(
      "span",
      "",
      "As seis salas do Centro Comunitário foram concluídas!"
    );

    congratulations.append(title, message);
    roomsElement.appendChild(congratulations);
  }

  if (visibleBundles === 0) {
    roomsElement.prepend(
      createElement(
        "p",
        "empty-filter",
        showUnselectedOnly
          ? "Nenhum item padrão não selecionado corresponde aos filtros atuais."
          : "Nenhum item disponível para esta estação."
      )
    );
  }
}

seasonFilter?.addEventListener("change", render);

unselectedFilter?.addEventListener("click", () => {
  const showUnselectedOnly =
    unselectedFilter.getAttribute("aria-pressed") !== "true";
  unselectedFilter.setAttribute("aria-pressed", String(showUnselectedOnly));
  unselectedFilter.textContent = showUnselectedOnly
    ? "Mostrar todos os itens"
    : "Mostrar só não selecionados";
  render();
});

document.getElementById("reset-button")?.addEventListener("click", () => {
  const confirmed = confirm(
    "Tem certeza de que deseja desmarcar todos os itens?"
  );

  if (!confirmed) {
    return;
  }

  checked = {};
  saveProgress();
  render();
});

render();
