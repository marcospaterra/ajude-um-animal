
/**
 * ARQUITETURA DO SISTEMA - AMIGOS DE PATAS
 * 
 * 1. Frontend: 
 *    - React 18+ com TypeScript
 *    - Tailwind CSS para UI/UX responsiva
 *    - Lucide React para ícones
 *    - Recharts para visualização de metas e métricas
 * 
 * 2. Backend (Sugestão):
 *    - Node.js (NestJS) para escalabilidade
 *    - PostgreSQL (Prisma ORM) para dados estruturados (campanhas, usuários, transações)
 *    - Redis para cache de geolocalização e sessões
 * 
 * 3. Integrações de Pagamento:
 *    - Pagar.me ou Mercado Pago (Webhooks para confirmação automática de PIX e Cartão)
 * 
 * 4. LGPD:
 *    - Criptografia de dados sensíveis (AES-256)
 *    - Logs de consentimento de cookies e termos de uso
 *    - Anonimização opcional de doadores
 * 
 * ESTRUTURA DO BANCO DE DADOS:
 * - Users (id, name, email, password_hash, type, cpf_cnpj, verified_at)
 * - Campaigns (id, title, description, animal_type, target_amount, current_amount, status, lat, long, protector_id)
 * - Donations (id, campaign_id, user_id, amount, status, payment_id, is_recurring)
 * - Accountability (id, campaign_id, description, spent_amount, files_urls)
 */

export const TECH_SPECS = {
  frontend: "React + Tailwind + TS",
  backend: "Node.js + NestJS",
  database: "PostgreSQL",
  payments: "Pagar.me / PIX API",
  storage: "AWS S3 / Google Cloud Storage"
};
