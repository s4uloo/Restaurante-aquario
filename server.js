// ╔══════════════════════════════════════════════════════════════╗
// ║          🐠 SERVIDOR OTP — Restaurante Aquário               ║
// ║          Stack: Node.js + Express + Resend                   ║
// ╠══════════════════════════════════════════════════════════════╣
// ║  COMO RODAR (faça isso uma única vez):                       ║
// ║                                                              ║
// ║  1. Instale o Node.js em https://nodejs.org  (versão LTS)   ║
// ║                                                              ║
// ║  2. Abra o terminal NA PASTA deste arquivo e rode:          ║
// ║       npm install                                            ║
// ║                                                              ║
// ║  3. Configure suas chaves abaixo (RESEND_API_KEY, etc.)      ║
// ║                                                              ║
// ║  4. Inicie o servidor:                                       ║
// ║       node server.js                                         ║
// ║                                                              ║
// ║  5. Deixe o terminal aberto e abra o arquivo                 ║
// ║     restaurante-aquario.html no navegador.                   ║
// ║                                                              ║
// ║  O servidor roda em http://localhost:3001                    ║
// ╠══════════════════════════════════════════════════════════════╣
// ║  COMO OBTER A CHAVE DO RESEND:                               ║
// ║                                                              ║
// ║  1. Crie conta grátis em https://resend.com                  ║
// ║     (100 emails/dia grátis, sem cartão)                      ║
// ║                                                              ║
// ║  2. No painel → "API Keys" → "Create API Key"                ║
// ║     → copie a chave e cole em RESEND_API_KEY abaixo         ║
// ║                                                              ║
// ║  3. Em "Domains" você pode adicionar seu domínio             ║
// ║     para enviar com seu próprio email.                       ║
// ║     Sem domínio, use: onboarding@resend.dev                  ║
// ║     (funciona para o seu próprio email cadastrado no Resend) ║
// ╚══════════════════════════════════════════════════════════════╝

const express      = require('express');
const cors         = require('cors');
const { Resend }   = require('resend');

// ┌─────────────────────────────────────────────────────────────┐
// │  ⚙️  CONFIGURAÇÃO — edite aqui                              │
// └─────────────────────────────────────────────────────────────┘
const RESEND_API_KEY = 're_i2R6YDP4_PG2h1MTxdjGnv9KmXKmVbF4v';
const FROM_EMAIL     = 'onboarding@resend.dev';
const PORT           = 3001;
// ──────────────────────────────────────────────────────────────

const app    = express();
const resend = new Resend(RESEND_API_KEY);

// Armazena OTPs em memória: { email → { code, expiresAt, attempts } }
const otpStore = new Map();

const OTP_TTL_MS      = 5 * 60 * 1000; // 5 minutos
const MAX_ATTEMPTS    = 5;              // tentativas erradas permitidas

app.use(cors({ origin: '*' }));
app.use(express.json());

// ── Healthcheck ───────────────────────────────────────────────
app.get('/health', (_, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
});

// ── POST /send-otp ────────────────────────────────────────────
// Body: { email: "usuario@email.com" }
app.post('/send-otp', async (req, res) => {
    const { email } = req.body;

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ error: 'Email inválido.' });
    }

    // Gera código de 6 dígitos
    const code      = String(Math.floor(100000 + Math.random() * 900000));
    const expiresAt = Date.now() + OTP_TTL_MS;

    otpStore.set(email, { code, expiresAt, attempts: 0 });

    console.log(`\n[OTP] Código gerado para ${email}: ${code}`);
    console.log(`      Expira em: ${new Date(expiresAt).toLocaleTimeString('pt-BR')}`);

    try {
        const { error } = await resend.emails.send({
            from:    FROM_EMAIL,
            to:      email,
            subject: '🐠 Seu código de acesso — Restaurante Aquário',
            html: `
<!DOCTYPE html>
<html lang="pt-BR">
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:0;background:#f0f9ff;font-family:'Segoe UI',sans-serif">
  <table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 20px">
    <tr><td align="center">
      <table width="520" style="background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08)">

        <!-- Header -->
        <tr>
          <td style="background:linear-gradient(135deg,#1e3a8a,#0891b2);padding:32px;text-align:center">
            <div style="font-size:36px;margin-bottom:8px">🐠</div>
            <h1 style="color:#fff;margin:0;font-size:22px;font-weight:700">Restaurante Aquário</h1>
            <p style="color:#a5f3fc;margin:6px 0 0;font-size:14px">Uma experiência submarina gastronômica</p>
          </td>
        </tr>

        <!-- Body -->
        <tr>
          <td style="padding:36px 40px;text-align:center">
            <p style="color:#374151;font-size:16px;margin:0 0 8px">Seu código de verificação é:</p>
            <p style="color:#6b7280;font-size:14px;margin:0 0 28px">Válido por <strong>5 minutos</strong>. Não compartilhe com ninguém.</p>

            <div style="
              display:inline-block;
              background:linear-gradient(135deg,#1e3a8a,#0891b2);
              color:#fff;
              font-size:38px;
              font-weight:800;
              letter-spacing:12px;
              padding:20px 36px;
              border-radius:16px;
              margin-bottom:28px;
            ">${code}</div>

            <p style="color:#9ca3af;font-size:13px;line-height:1.6;margin:0">
              Se você não solicitou este código, ignore este email.<br>
              Sua conta permanece segura.
            </p>
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="background:#f8fafc;padding:20px;text-align:center;border-top:1px solid #e2e8f0">
            <p style="color:#94a3b8;font-size:12px;margin:0">
              Restaurante Aquário &nbsp;·&nbsp; Enviado via Resend
            </p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`,
        });

        if (error) {
            console.error('[Resend] Erro:', error);
            return res.status(500).json({ error: `Erro ao enviar email: ${error.message}` });
        }

        console.log(`[Resend] Email enviado com sucesso para ${email}`);
        res.json({ success: true, message: 'Código enviado com sucesso.' });

    } catch (err) {
        console.error('[Resend] Exceção:', err.message);
        res.status(500).json({ error: 'Falha ao enviar email. Verifique sua API Key e o email de origem.' });
    }
});

// ── POST /verify-otp ──────────────────────────────────────────
// Body: { email: "usuario@email.com", code: "123456" }
app.post('/verify-otp', (req, res) => {
    const { email, code } = req.body;

    if (!email || !code) {
        return res.status(400).json({ error: 'Email e código são obrigatórios.' });
    }

    const record = otpStore.get(email);

    if (!record) {
        return res.status(400).json({ error: 'Nenhum código solicitado para este email. Clique em "Reenviar".' });
    }

    if (Date.now() > record.expiresAt) {
        otpStore.delete(email);
        return res.status(400).json({ error: 'Código expirado. Solicite um novo.' });
    }

    if (record.attempts >= MAX_ATTEMPTS) {
        otpStore.delete(email);
        return res.status(400).json({ error: 'Muitas tentativas. Solicite um novo código.' });
    }

    if (record.code !== String(code).trim()) {
        record.attempts++;
        const restantes = MAX_ATTEMPTS - record.attempts;
        return res.status(400).json({
            error: restantes > 0
                ? `Código incorreto. ${restantes} tentativa(s) restante(s).`
                : 'Código incorreto. Nenhuma tentativa restante — solicite um novo.'
        });
    }

    // ✅ Código válido
    otpStore.delete(email);
    console.log(`[OTP] Verificação bem-sucedida para ${email}`);
    res.json({ success: true, message: 'Código verificado com sucesso!' });
});

// ── Inicia servidor ───────────────────────────────────────────
app.listen(PORT, () => {
    console.log('\n╔══════════════════════════════════════════════╗');
    console.log('║   🐠  Restaurante Aquário — Servidor OTP     ║');
    console.log('╠══════════════════════════════════════════════╣');
    console.log(`║   Rodando em: http://localhost:${PORT}          ║`);
    console.log('║                                              ║');
    console.log('║   POST /send-otp    → envia código           ║');
    console.log('║   POST /verify-otp  → verifica código        ║');
    console.log('║   GET  /health      → status do servidor     ║');
    console.log('╚══════════════════════════════════════════════╝\n');

    if (RESEND_API_KEY === 'SUA_CHAVE_RESEND_AQUI') {
        console.log('⚠️  ATENÇÃO: RESEND_API_KEY não configurada!');
        console.log('   Crie sua chave em https://resend.com e cole em server.js\n');
    }
});
