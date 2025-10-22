// Basic interactive site behavior + fake login validation + products population

// --- DOM helpers (Gerais) ---
const authToggleBtn = document.getElementById('authToggleBtn');
const openCadastroBtnNav = document.getElementById('openCadastroBtnNav');
const chips = document.querySelectorAll('.chip');
const productGrid = document.getElementById('productGrid');
const yearEl = document.getElementById('year');

// --- DOM helpers (Login) ---
const loginModal = document.getElementById('loginModal');
const closeLogin = document.getElementById('closeLogin');
const cancelLogin = document.getElementById('cancelLogin');
const loginForm = document.getElementById('loginForm');
const loginError = document.getElementById('loginError');

// --- DOM helpers (Cadastro de Usuário) ---
const registerModal = document.getElementById('registerModal');
const closeRegister = document.getElementById('closeRegister');
const cancelRegister = document.getElementById('cancelRegister');
const registerForm = document.getElementById('registerForm');
const registerError = document.getElementById('registerError');
const openRegisterFromLogin = document.getElementById('openRegisterFromLogin');
const openLoginFromRegister = document.getElementById('openLoginFromRegister');

// --- DOM helpers (Cadastro de Produto) ---
const cadastroModal = document.getElementById('cadastroModal');
const closeCadastro = document.getElementById('closeCadastro');
const cancelCadastro = document.getElementById('cancelCadastro');
const cadastroForm = document.getElementById('cadastroForm');

// --- Dados e Estado ---
let isLoggedIn = false;
let loggedInUser = null;

// Simulação de Banco de Dados de Usuários
const users = [
    { 
        nome: 'Admin Estoque', 
        cpf: '000.000.000-00', 
        email: 'admin@techworld.com', 
        senha: 'senha123', 
        permissoes: ['estoque'] // Usuário com permissão para cadastrar produto (CT01 - Pré-condição)
    },
];

// set year
if(yearEl) yearEl.textContent = new Date().getFullYear();

// Função para atualizar botões e estado da UI após login/logout
function updateUIForLogin() {
    if (isLoggedIn) {
        authToggleBtn.textContent = 'Logout';
        authToggleBtn.classList.remove('btn-outline');
        authToggleBtn.classList.add('btn-ghost');
        // Acesso ao cadastro de produto só é exibido se o usuário estiver logado
        openCadastroBtnNav.classList.remove('hidden');
    } else {
        authToggleBtn.textContent = 'Login';
        authToggleBtn.classList.add('btn-outline');
        authToggleBtn.classList.remove('btn-ghost');
        openCadastroBtnNav.classList.add('hidden');
        loggedInUser = null;
    }
}
updateUIForLogin(); // Inicializa a UI

// menu active on scroll & smooth
document.querySelectorAll('.menu-item').forEach(a=>{
  a.addEventListener('click', (e)=>{
    e.preventDefault();
    const id = a.getAttribute('href');
    document.querySelector(id).scrollIntoView({behavior:'smooth',block:'start'});
    document.querySelectorAll('.menu-item').forEach(x=>x.classList.remove('active'));
    a.classList.add('active');
  });
});

// Lógica de Login/Logout
authToggleBtn && authToggleBtn.addEventListener('click', () => {
    if (isLoggedIn) {
        // Logout
        isLoggedIn = false;
        alert('Logout feito com sucesso.');
        updateUIForLogin();
    } else {
        // Abrir Modal de Login
        loginModal.classList.remove('hidden');
    }
});

// Navegação entre Modais
openRegisterFromLogin && openRegisterFromLogin.addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.classList.add('hidden');
    registerModal.classList.remove('hidden');
    registerError.classList.add('hidden');
    registerForm.reset();
});

openLoginFromRegister && openLoginFromRegister.addEventListener('click', (e) => {
    e.preventDefault();
    registerModal.classList.add('hidden');
    loginModal.classList.remove('hidden');
    loginError.classList.add('hidden');
    loginForm.reset();
});

// Fechar Modais (Geral)
closeLogin && closeLogin.addEventListener('click', ()=> { loginModal.classList.add('hidden'); loginError.classList.add('hidden'); });
cancelLogin && cancelLogin.addEventListener('click', ()=> { loginModal.classList.add('hidden'); loginError.classList.add('hidden'); });

closeRegister && closeRegister.addEventListener('click', ()=> { registerModal.classList.add('hidden'); registerError.classList.add('hidden'); });
cancelRegister && cancelRegister.addEventListener('click', ()=> { registerModal.classList.add('hidden'); registerError.classList.add('hidden'); });

// open cadastro handlers (produto)
openCadastroBtnNav && openCadastroBtnNav.addEventListener('click', ()=> {
  cadastroModal.classList.remove('hidden');
});
closeCadastro && closeCadastro.addEventListener('click', ()=> { cadastroModal.classList.add('hidden'); });
cancelCadastro && cancelCadastro.addEventListener('click', ()=> { cadastroModal.classList.add('hidden'); });


// fake product dataset (Atualizado com Notebook)
const products = [
  { 
    id: 'c1', cat:'celular', title:'Smartphone X', description: 'Modelo avançado', price:'2199.00', 
    img:'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=1',
    lote: 'LOTE-A1', tensao: 'Bivolt', dimensoes: '15x7x0.8cm', resolucao: '2400x1080', capacidade: '128GB', conectividade: '5G, Wi-Fi 6', quantidade: 50, estoqueMinimo: 10
  },
  { 
    id: 'n1', cat:'notebook', title:'Notebook Gamer Pro', description: 'Notebook de alto desempenho', price:'7999.00', 
    img:'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=3',
    lote: 'LOTE-N1', tensao: 'Bivolt', dimensoes: '36x2x25cm', resolucao: '1920x1080', capacidade: '512GB SSD', conectividade: 'Wi-Fi 6, Bluetooth', quantidade: 12, estoqueMinimo: 5
  },
  { 
    id: 'c2', cat:'celular', title:'Smartphone Lite', description: 'Modelo básico', price:'1299.00', 
    img:'https://i.zst.com.br/thumbs/12/7/11/-552078771.jpg',
    lote: 'LOTE-A2', tensao: 'Bivolt', dimensoes: '16x8x0.9cm', resolucao: '1600x720', capacidade: '64GB', conectividade: '4G, Wi-Fi 5', quantidade: 15, estoqueMinimo: 5
  },
  { 
    id: 't1', cat:'tablet', title:'Tablet Pro', description: 'Tablet para produtividade', price:'1499.00', 
    img:'https://site.fastshop.com.br/_next/image?url=https%3A%2F%2Ffastshopbr.vtexassets.com%2Farquivos%2Fids%2F2091675%2F0_7b419548-f6b4-4baf-a23b-de69f0a144be.jpg%3Fv%3D638901758853970000&w=1280&q=75',
    lote: 'LOTE-B1', tensao: 'Bivolt', dimensoes: '25x17x0.7cm', resolucao: '2560x1600', capacidade: '256GB', conectividade: 'Wi-Fi 6', quantidade: 8, estoqueMinimo: 5
  },
  { 
    id: 'tv1', cat:'tv', title:'TV Ultra 4K', description: 'TV de alta resolução', price:'3999.00', 
    img:'data:image/jpeg;base64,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',
    lote: 'LOTE-C1', tensao: '110V', dimensoes: '120x70x8cm', resolucao: '3840x2160', capacidade: 'N/A', conectividade: 'Wi-Fi, Ethernet', quantidade: 3, estoqueMinimo: 2
  },
  { 
    id: 'a1', cat:'acessorio', title:'Fone Wireless', description: 'Fone de ouvido sem fio', price:'299.00', 
    img:'https://m.media-amazon.com/images/I/41T6UXPj8vL._AC_UF1000,1000_QL80_.jpg',
    lote: 'LOTE-D1', tensao: 'N/A', dimensoes: 'Pequeno', resolucao: 'N/A', capacidade: 'N/A', conectividade: 'Bluetooth 5.2', quantidade: 100, estoqueMinimo: 30
  },
  { 
    id: 'a2', cat:'acessorio', title:'SSD 1TB', description: 'SSD de alta velocidade', price:'549.00', 
    img:'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSOh7CoEyxCIpDk_byO8000b5sfFbtbrerPcFSIBKPbexG2gaJdo61hPwlJ0r0yzovJp0WwKbJnYOIBF8602lDSF3a3Xfl286sNhMHoc2UIeWX6VThye8LrAHt_7EKezVs0PqALiQE&usqp=CAc',
    lote: 'LOTE-D2', tensao: 'N/A', dimensoes: '2.5 polegadas', resolucao: 'N/A', capacidade: '1TB', conectividade: 'SATA III', quantidade: 20, estoqueMinimo: 5
  },
];

// render products (Mantido)
function renderProducts(filter='all'){
  productGrid.innerHTML = '';
  const list = products.filter(p => filter==='all' ? true : p.cat === filter);
  if(list.length===0){
    productGrid.innerHTML = '<div style="color:#cbd5e1;padding:20px;text-align:center;">Nenhum produto encontrado.</div>';
    return;
  }
  list.forEach(p=>{
    const isLowStock = p.quantidade <= p.estoqueMinimo; // RF05: Alerta de Estoque Mínimo
    const el = document.createElement('div');
    el.className = 'product';
    // Adiciona uma pequena borda vermelha e texto se o estoque for baixo
    el.style.border = isLowStock ? '2px solid #b00020' : '';
    el.innerHTML = `
      <img src="${p.img}" alt="${p.title}" loading="lazy">
      <div class="meta">
        <div>
          <div style="font-weight:700">${p.title}</div>
          <small>Lote: ${p.lote} • Categoria: ${p.cat}</small>
          ${isLowStock ? '<div style="color:#b00020;font-size:12px;font-weight:700;margin-top:4px;">ALERTA: Estoque Baixo!</div>' : ''}
        </div>
        <div style="text-align:right">
          <div style="font-weight:700">R$ ${p.price}</div>
          <small style="color:#6b7280">Em estoque: ${p.quantidade}</small>
        </div>
      </div>
    `;
    productGrid.appendChild(el);
  });
}
renderProducts('all');

// chips filter (Mantido)
chips.forEach(ch=>{
  ch.addEventListener('click', ()=>{
    chips.forEach(x=>x.classList.remove('active'));
    ch.classList.add('active');
    const f = ch.getAttribute('data-filter');
    renderProducts(f);
  });
});

// contact form (demo - Mantido)
const contactForm = document.getElementById('contactForm');
if(contactForm){
  contactForm.addEventListener('submit', e=>{
    e.preventDefault();
    alert('Mensagem enviada! Obrigado pelo contato.');
    contactForm.reset();
  });
}

// CADASTRO DE USUÁRIO (com validações)
registerForm && registerForm.addEventListener('submit', e => {
    e.preventDefault();

    const nome = document.getElementById('regNome').value.trim();
    const cpf = document.getElementById('regCpf').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const senha = document.getElementById('regSenha').value;
    const confirmaSenha = document.getElementById('regConfirmaSenha').value;

    registerError.classList.add('hidden');
    registerError.textContent = '';

    // Validação 1: Senhas coincidem
    if (senha !== confirmaSenha) {
        registerError.textContent = 'As senhas digitadas não coincidem.';
        registerError.classList.remove('hidden');
        return;
    }
    
    // Validação 2: Senha tem pelo menos 6 caracteres
    if (senha.length < 6) {
        registerError.textContent = 'A senha deve ter no mínimo 6 caracteres.';
        registerError.classList.remove('hidden');
        return;
    }

    // Validação 3: CPF ou E-mail já cadastrado
    const exists = users.some(u => u.email === email || u.cpf === cpf);
    if (exists) {
        registerError.textContent = 'E-mail ou CPF já cadastrado.';
        registerError.classList.remove('hidden');
        return;
    }

    // Adiciona o novo usuário
    const newUser = {
        nome,
        cpf,
        email,
        senha, 
        permissoes: [] // Novos usuários sem permissão de estoque por padrão
    };
    users.push(newUser);

    // Feedback de sucesso
    alert('Conta cadastrada com sucesso.'); 
    registerModal.classList.add('hidden');
    registerForm.reset();
    
    // Volta para o login
    loginModal.classList.remove('hidden');
    document.getElementById('loginId').value = email;
});


// LOGIN: validation (RF06 - Realizar Login)
loginForm && loginForm.addEventListener('submit', e=>{
  e.preventDefault();
  const id = document.getElementById('loginId').value.trim();
  const senha = document.getElementById('loginSenha').value;

  loginError.classList.add('hidden');

  // Busca o usuário pelo Email ou CPF (simplificação para ID)
  const user = users.find(u => u.email === id || u.cpf === id);

  if(user && user.senha === senha){
    // sucesso (CT02 - Resultado Esperado)
    isLoggedIn = true;
    loggedInUser = user;
    updateUIForLogin();
    loginModal.classList.add('hidden');
    loginForm.reset();
    
    // Mensagem de sucesso solicitada
    alert('Login feito com sucesso.'); 
  } else {
    // erro (RF06: negar acesso e exibir mensagem de erro)
    loginError.textContent = 'Credenciais incorretas — ID ou senha inválidos.';
    loginError.classList.remove('hidden');
  }
});

// CADASTRO: form submission (RF01 - Cadastrar Produto)
cadastroForm && cadastroForm.addEventListener('submit', e=>{
    e.preventDefault();

    // 1. Validação de Pré-condição (CT01)
    if (!isLoggedIn) {
        alert("Erro: Você deve estar logado para cadastrar produtos (CT01 - Pré-condição).");
        cadastroModal.classList.add('hidden');
        loginModal.classList.remove('hidden');
        return;
    }
    
    // Simulação da permissão de estoque (CT01 - Pré-condição)
    // Apenas usuários com 'estoque' em permissões podem cadastrar
    if (!loggedInUser || !loggedInUser.permissoes.includes('estoque')) {
        alert("Erro: Seu usuário não tem permissão de estoque para realizar esta operação. Faça login com um usuário autorizado (ex: admin@techworld.com / senha123).");
        cadastroModal.classList.add('hidden');
        return;
    }
    
    // 2. Coleta e validação dos dados
    const newProduct = {
        id: document.getElementById('cadCodigo').value.trim(),
        cat: document.getElementById('cadCategoria').value,
        title: document.getElementById('cadNome').value.trim(),
        description: document.getElementById('cadNome').value.trim(),
        price: parseFloat(document.getElementById('cadPreco').value).toFixed(2),
        
        // Campos requeridos por RF01/CT01
        tensao: document.getElementById('cadTensao').value.trim(),
        dimensoes: document.getElementById('cadDimensoes').value.trim(),
        resolucao: document.getElementById('cadResolucao').value.trim(),
        capacidade: document.getElementById('cadCapacidade').value.trim(),
        conectividade: document.getElementById('cadConectividade').value.trim(),
        lote: document.getElementById('cadLote').value.trim(),
        quantidade: parseInt(document.getElementById('cadQuantidade').value),
        estoqueMinimo: parseInt(document.getElementById('cadEstoqueMinimo').value),
        img: document.getElementById('cadImgUrl').value || 'https://via.placeholder.com/800x600?text=Produto+Cadastrado'
    };

    // 3. Simulação de registro e validação de duplicidade de ID
    const exists = products.some(p => p.id === newProduct.id);
    if (exists) {
        alert('Erro: Já existe um produto com o ID/Código ' + newProduct.id + '. O ID do produto deve ser único.');
        return;
    }

    // 4. Adiciona o produto e atualiza a UI (CT01 - Resultado Esperado)
    products.push(newProduct);
    renderProducts('all'); // Recarrega a grade com o novo produto

    // 5. Feedback e fechamento do modal
    alert('Produto "'+ newProduct.title + '" cadastrado com sucesso!');
    cadastroForm.reset();
    cadastroModal.classList.add('hidden');
});

// small: close modal on ESC (atualizado para novos modais)
document.addEventListener('keydown', (e)=>{
  if(e.key === 'Escape'){
    loginModal.classList.add('hidden');
    loginError.classList.add('hidden');
    registerModal.classList.add('hidden');
    registerError.classList.add('hidden');
    cadastroModal.classList.add('hidden');
  }
});