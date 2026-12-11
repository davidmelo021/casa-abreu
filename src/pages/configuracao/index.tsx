import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useNavigate } from 'react-router-dom';
import {
  Container, Title, Section, SectionTitle,
  Input, Label, Button
} from '../perfil/styles';

export default function Configuracao() {
  const { token } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();
  const navigate = useNavigate();

  const [senhaAtual, setSenhaAtual] = useState('');
  const [novaSenha, setNovaSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [erroSenha, setErroSenha] = useState('');
  const [senhaAtualizada, setSenhaAtualizada] = useState(false);

  async function atualizarSenha() {
    setErroSenha('');

    if (novaSenha !== confirmarSenha) {
      setErroSenha('As senhas não coincidem!');
      return;
    }

    if (novaSenha.length < 6) {
      setErroSenha('A senha deve ter pelo menos 6 caracteres!');
      return;
    }

    try {
      const response = await fetch('http://localhost:3001/clientes/senha', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ senhaAtual, novaSenha }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErroSenha(data.message);
        return;
      }

      setSenhaAtualizada(true);
      setSenhaAtual('');
      setNovaSenha('');
      setConfirmarSenha('');
      setTimeout(() => setSenhaAtualizada(false), 3000);
    } catch {
      setErroSenha('Erro ao atualizar senha. Tente novamente.');
    }
  }

  return (
    <Container>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
        <button
          onClick={() => navigate('/perfil')}
          style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem', color: '#ff6600' }}
        >
          ←
        </button>
        <Title style={{ margin: 0 }}>⚙️ Configurações</Title>
      </div>

      <Section>
        <SectionTitle>🌙 Aparência</SectionTitle>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Label style={{ marginTop: 0 }}>Modo Escuro</Label>
          <button
            onClick={toggleDarkMode}
            style={{
              background: darkMode ? '#ff6600' : '#ddd',
              border: 'none',
              borderRadius: '20px',
              width: '50px',
              height: '26px',
              cursor: 'pointer',
              position: 'relative',
              transition: 'background 0.3s',
            }}
          >
            <span style={{
              position: 'absolute',
              top: '3px',
              left: darkMode ? '26px' : '3px',
              width: '20px',
              height: '20px',
              background: '#fff',
              borderRadius: '50%',
              transition: 'left 0.3s',
            }} />
          </button>
        </div>
      </Section>

      <Section>
        <SectionTitle>🔒 Alterar Senha</SectionTitle>
        <Label>Senha Atual</Label>
        <Input type="password" placeholder="Digite sua senha atual" value={senhaAtual} onChange={e => setSenhaAtual(e.target.value)} />
        <Label>Nova Senha</Label>
        <Input type="password" placeholder="Digite a nova senha" value={novaSenha} onChange={e => setNovaSenha(e.target.value)} />
        <Label>Confirmar Nova Senha</Label>
        <Input type="password" placeholder="Confirme a nova senha" value={confirmarSenha} onChange={e => setConfirmarSenha(e.target.value)} />
        {erroSenha && <p style={{ color: 'red', fontSize: '0.9rem', marginTop: '8px' }}>{erroSenha}</p>}
        <Button onClick={atualizarSenha} style={{ marginTop: '16px' }}>
          {senhaAtualizada ? '✅ Senha atualizada!' : 'Atualizar Senha'}
        </Button>
      </Section>
    </Container>
  );
}