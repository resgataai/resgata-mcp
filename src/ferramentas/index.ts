import type { Ferramenta } from '../mcp/ferramenta.js';
import { FERRAMENTAS_ATENDIMENTO } from './atendimento.js';
import { FERRAMENTAS_BI, hojePiloto } from './bi.js';
import { FERRAMENTAS_CAMPANHAS } from './campanhas.js';
import { FERRAMENTAS_CLIENTES } from './clientes.js';
import { capacidadesPiloto, FERRAMENTAS_CONTA, perfilPiloto } from './conta.js';
import { FERRAMENTAS_CONTATO } from './contato.js';
import { FERRAMENTAS_DIAGNOSTICO } from './diagnostico.js';
import { FERRAMENTAS_DIAGNOSTICO_CLIENTE } from './diagnostico-cliente.js';
import { FERRAMENTAS_PROPOSTAS } from './propostas.js';

/** Catálogo do incremento 1 (28 ferramentas; PLANO §3.1 P5). Um arquivo por domínio. */
export const FERRAMENTAS: readonly Ferramenta[] = [
  ...FERRAMENTAS_CONTA,
  ...FERRAMENTAS_CLIENTES,
  ...FERRAMENTAS_PROPOSTAS,
  ...FERRAMENTAS_BI,
  ...FERRAMENTAS_CAMPANHAS,
  ...FERRAMENTAS_CONTATO,
  ...FERRAMENTAS_ATENDIMENTO,
  ...FERRAMENTAS_DIAGNOSTICO,
  ...FERRAMENTAS_DIAGNOSTICO_CLIENTE,
];

/** As mesmas definições são usadas pelo SDK e pela consulta ao catálogo do piloto HTTP. */
export const FERRAMENTAS_PILOTO: readonly Ferramenta[] = [perfilPiloto, capacidadesPiloto, hojePiloto];
