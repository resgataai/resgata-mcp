import { createHash } from 'node:crypto';
import { nomeDoCliente } from './cimd.js';

export type AplicativoPiloto = 'Claude' | 'Claude Code' | 'Codex';
export type Piloto = {
  titular: string;
  matricula?: AplicativoPiloto;
  grants: Partial<Record<AplicativoPiloto, string>>;
};

export type PerfilCorporativo = { nome: string | null; email: string | null; papeis: string[] };

export const FERRAMENTAS_DO_PILOTO: ReadonlySet<string> = new Set([
  'resgata_quem_sou',
  'resgata_capacidades',
  'bi_hoje',
]);
export const hashPiloto = (id: string) => createHash('sha256').update(id).digest('hex');

export function matriculaAberta(piloto: Piloto, clientId: string): boolean {
  return piloto.matricula !== undefined && nomeDoCliente(clientId) === piloto.matricula;
}

export function podeMatricular(piloto: Piloto, sub: string, clientId: string): boolean {
  return matriculaAberta(piloto, clientId) && hashPiloto(sub) === piloto.titular;
}

export function permiteGrant(piloto: Piloto, sub: string, clientId: string, grantId: string): boolean {
  const aplicativo = nomeDoCliente(clientId);
  if (aplicativo !== 'Claude' && aplicativo !== 'Claude Code' && aplicativo !== 'Codex') return false;
  return hashPiloto(sub) === piloto.titular && piloto.grants[aplicativo] === hashPiloto(grantId);
}
