function doGet() {
  return HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle('Consulta de Pacientes - Dra. Valeska')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function buscarPacientes(nomeParcial) {
  try {
    const idPlanilha = "1Wc7BWP8qLtmn7tEO8Drn1f6vaAR79G6J6snlXQzxtvA"; 
    const ss = SpreadsheetApp.openById(idPlanilha);
    const sheet = ss.getSheets()[0]; 
    const dados = sheet.getDataRange().getValues();
    const cabecalho = dados[0];
    
    if (!nomeParcial || nomeParcial.trim() === "") return [];
    const termo = nomeParcial.toString().toLowerCase().trim();
    const resultados = [];

    for (let i = 1; i < dados.length; i++) {
      let nomePaciente = dados[i][2] ? String(dados[i][2]).trim() : "";
      if (nomePaciente.toLowerCase().includes(termo)) {
        resultados.push({
          nome: nomePaciente,
          dados: dados[i].map(c => String(c)), 
          cabecalho: cabecalho.map(c => String(c))
        });
      }
    }
    return resultados;
  } catch (e) {
    return "ERRO: " + e.message;
  }
}

// Função para decidir qual página mostrar (Consulta ou Formulário)
// Acesse: URL_DO_APP?pagina=form para ver o formulário
function doGet(e) {
  let pagina = e.parameter.pagina || "Index"; // Padrão é a página de consulta
  
  return HtmlService.createTemplateFromFile(pagina)
    .evaluate()
    .setTitle('Dra. Valeska Rocha')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
function salvarDados(obj) {
  try {
    const idPlanilha = "1Wc7BWP8qLtmn7tEO8Drn1f6vaAR79G6J6snlXQzxtvA";
    const ss = SpreadsheetApp.openById(idPlanilha);
    const sheet = ss.getSheets()[0];
    
    const dataHora = new Date();
    
    // Montagem da linha seguindo as colunas: 
    // A: Data/Hora, B: E-mail, C: Nome, D: Nascimento, E: Tel, F-M: Perguntas
    const novaLinha = [
      dataHora, 
      obj.email,         // Captura o e-mail do novo campo
      obj.nome, 
      obj.nascimento,    // Formato DD/MM/AAAA vindo do input mascarado
      obj.telefone, 
      obj.p1, obj.p2, obj.p3, obj.p4, obj.p5, obj.p6, obj.p7, obj.p8
    ];
    
    sheet.appendRow(novaLinha);
    return true;
  } catch (e) {
    throw new Error("Erro ao salvar dados: " + e.message);
  }
}