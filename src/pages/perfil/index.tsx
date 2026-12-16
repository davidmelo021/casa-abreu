import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Container, Title, Section, SectionTitle,
  Input, Label, Button, Grid, FavoritoCard,
  PedidoCard, PedidoHeader, PedidoStatus, PedidoLinha,
  PedidoRodape, PedidoTotal
} from './styles';

interface Perfil {
  nome: string;
  email: string;
  telefone: string;
  cep: string;
  rua: string;
  numero: string;
  bairro: string;
  cidade: string;
  estado: string;
}

interface Favorito {
  id: number;
  produto_nome: string;
  produto_preco: number;
  produto_imagem: string;
}

interface ItemPedido {
  id: number;
  produto_nome: string;
  preco: string | number;
  quantidade: number;
}

interface Pedido {
  id: number;
  total: number;
  status: string;
  created_at: string;
  forma_pagamento: string | null;
  bandeira: string | null;
  parcelas: number | null;
  itens: ItemPedido[];
}

const nomesPagamento: Record<string, string> = {
  credito: 'Cartão de crédito',
  debito: 'Cartão de débito',
  pix: 'PIX',
  boleto: 'Boleto',
};

export default function Perfil() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [perfil, setPerfil] = useState<Perfil>({
    nome: '', email: '', telefone: '', cep: '',
    rua: '', numero: '', bairro: '', cidade: '', estado: '',
  });
  const [favoritos, setFavoritos] = useState<Favorito[]>([]);
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [salvo, setSalvo] = useState(false);

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    async function carregar() {
      try {
        const headers = { Authorization: `Bearer ${token}` };
        const [pRes, fRes, pedRes] = await Promise.all([
          fetch('http://localhost:3001/clientes/perfil', { headers }),
          fetch('http://localhost:3001/clientes/favoritos', { headers }),
          fetch('http://localhost:3001/pedidos', { headers }),
        ]);

        if (pRes.status === 401 || fRes.status === 401 || pedRes.status === 401) {
          logout();
          navigate('/login');
          return;
        }

        if (pRes.ok) setPerfil(await pRes.json());

        if (fRes.ok) {
          const f = await fRes.json();
          setFavoritos(Array.isArray(f) ? f : []);
        }

        if (pedRes.ok) {
          const p = await pedRes.json();
          setPedidos(Array.isArray(p) ? p : []);
        }
      } catch {
        console.error('Erro ao carregar o perfil');
      }
    }

    carregar();
  }, [token]);

  async function salvarPerfil() {
    await fetch('http://localhost:3001/clientes/perfil', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(perfil),
    });
    setSalvo(true);
    setTimeout(() => setSalvo(false), 3000);
  }

  async function removerFavorito(id: number) {
    await fetch(`http://localhost:3001/clientes/favoritos/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    setFavoritos(prev => prev.filter(f => f.id !== id));
  }

  return (
    <Container>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <Title style={{ margin: 0 }}>Meu Perfil</Title>
        <button
          onClick={() => navigate('/configuracoes')}
          style={{
            background: 'none',
            border: '2px solid #ff6600',
            color: '#ff6600',
            borderRadius: '8px',
            padding: '8px 16px',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '0.9rem',
          }}
        >
          ⚙️ Configurações
        </button>
      </div>

      <Section>
        <SectionTitle>👤 Dados Pessoais</SectionTitle>
        <Label>Nome</Label>
        <Input value={perfil.nome} onChange={e => setPerfil({ ...perfil, nome: e.target.value })} />
        <Label>Email</Label>
        <Input value={perfil.email} disabled />
        <Label>Telefone</Label>
        <Input value={perfil.telefone || ''} onChange={e => setPerfil({ ...perfil, telefone: e.target.value })} placeholder="(00)00000-0000" />
      </Section>

      <Section>
        <SectionTitle>📦 Endereço de Entrega</SectionTitle>
        <Label>CEP</Label>
        <Input value={perfil.cep || ''} onChange={e => setPerfil({ ...perfil, cep: e.target.value })} placeholder="00000-000" />
        <Grid>
          <div>
            <Label>Rua</Label>
            <Input value={perfil.rua || ''} onChange={e => setPerfil({ ...perfil, rua: e.target.value })} placeholder="Nome da rua" />
          </div>
          <div>
            <Label>Número</Label>
            <Input value={perfil.numero || ''} onChange={e => setPerfil({ ...perfil, numero: e.target.value })} placeholder="Nº" />
          </div>
        </Grid>
        <Label>Bairro</Label>
        <Input value={perfil.bairro || ''} onChange={e => setPerfil({ ...perfil, bairro: e.target.value })} placeholder="Bairro" />
        <Grid>
          <div>
            <Label>Cidade</Label>
            <Input value={perfil.cidade || ''} onChange={e => setPerfil({ ...perfil, cidade: e.target.value })} placeholder="Cidade" />
          </div>
          <div>
            <Label>Estado</Label>
            <Input value={perfil.estado || ''} onChange={e => setPerfil({ ...perfil, estado: e.target.value })} placeholder="UF" maxLength={2} />
          </div>
        </Grid>
      </Section>

      <Button onClick={salvarPerfil}>
        {salvo ? '✅ Salvo com sucesso!' : 'Salvar Alterações'}
      </Button>

      <Section>
        <SectionTitle>❤️ Produtos Favoritos</SectionTitle>
        {favoritos.length === 0 && <p>Nenhum produto favorito adicionado.</p>}
        <Grid>
          {favoritos.map(f => (
            <FavoritoCard key={f.id}>
              <img src={f.produto_imagem} alt={f.produto_nome} />
              <p>{f.produto_nome}</p>
              <p>R$ {Number(f.produto_preco).toFixed(2)}</p>
              <button onClick={() => removerFavorito(f.id)}>Remover</button>
            </FavoritoCard>
          ))}
        </Grid>
      </Section>

      <Section>
        <SectionTitle>📋 Histórico de Pedidos</SectionTitle>
        {pedidos.length === 0 && <p>Nenhum pedido realizado.</p>}

        {pedidos.map(p => (
          <PedidoCard key={p.id}>
            <PedidoHeader>
              <span>Pedido #{p.id} · {new Date(p.created_at).toLocaleDateString('pt-BR')}</span>
              <PedidoStatus>{p.status}</PedidoStatus>
            </PedidoHeader>

            {(p.itens ?? []).map(item => (
              <PedidoLinha key={item.id}>
                <span>{item.quantidade}x {item.produto_nome}</span>
                <span>R$ {(Number(item.preco) * item.quantidade).toFixed(2)}</span>
              </PedidoLinha>
            ))}

            <PedidoRodape>
              {p.forma_pagamento && (
                <p>
                  💳 {nomesPagamento[p.forma_pagamento] ?? p.forma_pagamento}
                  {p.bandeira && ` (${p.bandeira})`}
                </p>
              )}
              {p.forma_pagamento === 'credito' && p.parcelas && p.parcelas > 1 && (
                <p>{p.parcelas}x de R$ {(Number(p.total) / p.parcelas).toFixed(2)}</p>
              )}
              {p.forma_pagamento === 'credito' && p.parcelas === 1 && <p>À vista</p>}
            </PedidoRodape>

            <PedidoTotal>
              <span>Total</span>
              <span>R$ {Number(p.total).toFixed(2)}</span>
            </PedidoTotal>
          </PedidoCard>
        ))}
      </Section>
    </Container>
  );
}