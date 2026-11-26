// Cole este código em Extensões > Apps Script da planilha "Leads Diagnóstico MEI"
// e publique como App da Web (Executar como: Eu; Acesso: Qualquer pessoa).
const ABA = 'Leads';
const limpa = v => { v = String(v ?? '').slice(0, 300); return /^[=+\-@]/.test(v) ? "'" + v : v; };

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (d.site) return ok(); // campo-isca anti-robô
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getSheetByName(ABA) || ss.insertSheet(ABA);
  if (sh.getLastRow() === 0) sh.appendRow(['Data', 'Nome', 'WhatsApp', 'E-mail', 'CNPJ', 'Razão social',
    'Situação MEI', 'Faturamento informado', '% do limite', 'Consentimento LGPD', 'Versão']);
  sh.appendRow([new Date(), ...[d.nome, d.whatsapp, d.email, d.cnpj, d.razao, d.situacao,
    d.faturamento, d.pct].map(limpa), d.consentimento ? 'Sim' : 'Não', limpa(d.versao)]);
  MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'Novo lead MEI: ' + limpa(d.nome),
    `${limpa(d.nome)} · ${limpa(d.whatsapp)} · CNPJ ${limpa(d.cnpj)} · ${limpa(d.situacao)}`);
  return ok();
}
const ok = () => ContentService.createTextOutput('{"ok":true}').setMimeType(ContentService.MimeType.JSON);
