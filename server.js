const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const https = require('https');

const app = express();
const PORT = 3001;

// Configuração da API Paradise
const PARADISE_API_KEY = 'sk_ebcb545318308996bdd2b235a9158ca4a9e87cbbef55378d08ac1215e0ed09bc';
const PARADISE_API_URL = 'https://multi.paradisepags.com/api/v1';

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Log de todas as requisições
app.use((req, res, next) => {
  console.log(`📨 ${req.method} ${req.url}`);
  next();
});

// Função auxiliar para fazer requisições HTTPS
function makeRequest(url, options) {
  return new Promise((resolve, reject) => {
    const req = https.request(url, options, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          resolve(data);
        }
      });
    });
    
    req.on('error', (error) => {
      reject(error);
    });
    
    if (options.body) {
      req.write(options.body);
    }
    
    req.end();
  });
}

// Banco de dados simulado (em produção, use um banco real)
const users = [
  { cpf: '45228410864', name: 'Matheus', phone: '11999999999', email: 'matheus@email.com' },
  { cpf: '12345678900', name: 'João Silva', phone: '11988888888', email: 'joao@email.com' },
  { cpf: '98765432100', name: 'Maria Santos', phone: '11977777777', email: 'maria@email.com' }
];

// ============= ROTAS DE USUÁRIOS =============

// Rota para buscar usuário por CPF
app.get('/api/users/cpf/:cpf', (req, res) => {
  const cpf = req.params.cpf.replace(/\D/g, ''); // Remove formatação
  
  const user = users.find(u => u.cpf === cpf);
  
  if (user) {
    res.json({
      success: true,
      name: user.name,
      isExistingCustomer: true
    });
  } else {
    res.status(404).json({
      success: false,
      message: 'Usuário não encontrado',
      isExistingCustomer: false
    });
  }
});

// Rota para cadastrar novo usuário
app.post('/api/users', (req, res) => {
  const { cpf, name, phone, email } = req.body;
  
  const cpfClean = cpf.replace(/\D/g, '');
  
  // Verifica se CPF já existe
  const existingUser = users.find(u => u.cpf === cpfClean);
  if (existingUser) {
    return res.status(400).json({
      success: false,
      message: 'CPF já cadastrado'
    });
  }
  
  // Adiciona novo usuário
  const newUser = { cpf: cpfClean, name, phone, email };
  users.push(newUser);
  
  res.json({
    success: true,
    message: 'Usuário cadastrado com sucesso',
    user: newUser
  });
});

// Rota para listar todos os usuários (apenas para teste)
app.get('/api/users', (req, res) => {
  res.json({
    success: true,
    users: users
  });
});

// ============= ROTAS PIX (PARADISE API) =============

// Criar transação Pix
app.post('/api/pix/create', async (req, res) => {
  try {
    const { amount, description, reference, customer } = req.body;

    console.log('💰 Valor recebido:', amount);

    const postData = JSON.stringify({
      amount,
      description,
      reference,
      source: 'api_externa',
      customer
    });

    console.log('📤 Enviando para Paradise API:', postData);

    const data = await makeRequest(`${PARADISE_API_URL}/transaction.php`, {
      method: 'POST',
      headers: {
        'X-API-Key': PARADISE_API_KEY,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      },
      body: postData
    });

    console.log('📥 Resposta completa da Paradise:', JSON.stringify(data, null, 2));

    if (data.status === 'success') {
      console.log('✅ Transação criada!');
      console.log('🔑 Transaction ID:', data.transaction_id);
      console.log('📝 QR Code texto:', data.qr_code ? 'OK' : 'FALTANDO');
      console.log('🖼️ QR Code base64:', data.qr_code_base64 ? 'OK' : 'FALTANDO');
      
      res.json({
        success: true,
        transaction_id: data.transaction_id,
        qr_code: data.qr_code,
        qr_code_base64: data.qr_code_base64,
        expires_at: data.expires_at
      });
    } else {
      console.error('❌ Erro na resposta da Paradise:', data);
      res.status(400).json({
        success: false,
        message: 'Erro ao criar transação Pix',
        error: data
      });
    }
  } catch (error) {
    console.error('❌ Erro ao criar transação:', error);
    res.status(500).json({
      success: false,
      message: 'Erro interno ao processar pagamento',
      error: error.message
    });
  }
});

// Consultar status da transação
app.get('/api/pix/status/:transactionId', async (req, res) => {
  try {
    const { transactionId } = req.params;

    const data = await makeRequest(
      `${PARADISE_API_URL}/query.php?action=get_transaction&id=${transactionId}`,
      {
        method: 'GET',
        headers: {
          'X-API-Key': PARADISE_API_KEY
        }
      }
    );

    res.json({
      success: true,
      status: data.status,
      transaction: data
    });
  } catch (error) {
    console.error('Erro ao consultar transação:', error);
    res.status(500).json({
      success: false,
      message: 'Erro ao consultar status do pagamento',
      error: error.message
    });
  }
});

// Webhook para receber notificações da Paradise
app.post('/api/pix/webhook', (req, res) => {
  try {
    const webhookData = req.body;
    
    console.log('📩 Webhook recebido:', webhookData);
    
    // Aqui você pode processar o webhook
    // Por exemplo: atualizar status do pedido no banco de dados
    
    if (webhookData.status === 'approved') {
      console.log('✅ Pagamento aprovado!', webhookData.transaction_id);
      // Atualizar pedido como pago
    }
    
    // Responde com 200 OK para confirmar recebimento
    res.status(200).json({ received: true });
  } catch (error) {
    console.error('Erro ao processar webhook:', error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
  console.log(`📋 Usuários cadastrados: ${users.length}`);
  console.log(`💳 API Pix Paradise configurada`);
});
