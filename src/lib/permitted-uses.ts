// What documents this software may be used for, shown on every install at
// /electronic-signatures and confirmed by the sender before each send. The
// version is stored with each send, so the record shows which list the
// sender confirmed.

export const PERMITTED_USE_VERSION = "2026-11-14";
export const PERMITTED_USE_PATH = "/electronic-signatures";

export type UseSection = { heading: string; items: string[] };

/** Documents the US laws exclude from electronic signature (ESIGN 103, UETA 3). */
export const US_EXCLUDED_DOCUMENTS: string[] = [
  "Testamentos, codicilos e fideicomissos testamentários.",
  "Adoção, divórcio e outras questões de direito de família.",
  "Ordens judiciais, intimações e documentos oficiais de processos, como petições.",
  "Notificações de inadimplência, execução de hipoteca, despejo ou retomada ligadas a contrato de crédito ou aluguel da residência principal.",
  "Avisos de corte ou encerramento de serviços essenciais (água, aquecimento, energia).",
  "Avisos de cancelamento de benefícios de seguro de saúde ou de vida (exceto anuidades).",
  "Avisos de recall de produtos e de falhas graves que ponham em risco a saúde ou a segurança.",
  "Documentos que precisam acompanhar o transporte ou manuseio de materiais perigosos, pesticidas ou outras substâncias tóxicas.",
  "A maior parte do Uniform Commercial Code, exceto vendas e locações (por exemplo, títulos de crédito como notas promissórias destinadas a circular).",
  "Qualquer outro documento que seu estado ou país exija em papel, com firma reconhecida em cartório ou testemunhas presenciais, como muitas escrituras de imóveis.",
];

/** Documents that the EU and member states commonly keep out of simple e-signatures. */
export const EU_LIMITS: string[] = [
  "Contratos que criam ou transferem direitos sobre imóveis (exceto locação), para os quais a maioria dos países-membros exige escritura pública.",
  "Contratos que por lei dependem de um tribunal, autoridade pública ou tabelião.",
  "Fianças e garantias prestadas por consumidores, e questões de família ou sucessões, em muitos países-membros.",
  "Qualquer documento que a lei exija com assinatura eletrônica qualificada (QES), a menos que esta instalação tenha um provedor de assinatura e o envio use assinaturas qualificadas, com cada signatário portando um certificado qualificado.",
];

export const WHAT_IT_IS: UseSection = {
  heading: "O que é o Signudoc",
  items: [
    "Uma ferramenta para acordos comerciais do dia a dia: contratos de venda e de prestação de serviços, acordos de confidencialidade, cartas-proposta, pedidos de compra, termos de consentimento e aprovação e documentos semelhantes.",
    "Nos EUA, as assinaturas feitas aqui são assinaturas eletrônicas nos termos do ESIGN e do UETA (e do ESRA de Nova York).",
    "Na União Europeia e no Reino Unido, são assinaturas eletrônicas simples (SES) segundo o eIDAS. Um tribunal não pode recusá-las apenas por serem eletrônicas, mas pode ser preciso demonstrar quem assinou. O certificado de auditoria, o PDF selado e o código de acesso ou por e-mail (opcionais) ajudam nisso.",
  ],
};

export const WHAT_IT_IS_NOT: UseSection = {
  heading: "O que o Signudoc não é",
  items: [
    "Não é, de fábrica, uma assinatura eletrônica avançada (AdES) ou qualificada (QES) segundo o eIDAS. A instalação pode adicionar um provedor de assinatura, e então o remetente pode pedir que cada signatário assine por ele com assinatura avançada ou qualificada em nome próprio; sem isso, o selo dos PDFs finalizados é o da própria instalação ou, com um certificado de selo comprado pela organização, um selo eletrônico avançado da organização, não dos signatários.",
    "Não é, de fábrica, um sistema validado para a norma FDA 21 CFR Part 11. Um administrador pode ativar o modo Part 11 (os signatários assinam com contas confirmadas e senha próprias, e cada assinatura mostra seu significado), mas a organização ainda precisa validar a instalação, redigir e seguir seus próprios procedimentos e certificar suas assinaturas eletrônicas perante a FDA.",
    "Não é um serviço coberto pela HIPAA. Não envie informações de saúde protegidas, a menos que a organização tenha acordos e controles próprios para cada serviço usado pela instalação.",
    "Não é um sistema de avisos ao consumidor além da concordância com registros eletrônicos dada por cada signatário. Se uma lei exigir a entrega eletrônica de avisos específicos ao consumidor, verifique se as regras dela são cumpridas.",
    "Não é aconselhamento jurídico. Quem administra esta instalação decide para quais documentos ela pode ser usada.",
  ],
};
