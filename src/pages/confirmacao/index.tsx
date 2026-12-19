import { Navigate,useLocation, useNavigate } from 'react-router-dom';
import {
  Container, Card, Icone, Title, Subtitle, Bloco, BlocoTitulo,
  PedidoNumero, ItemRow, ItemImg, ItemInfo, ItemPreco,
  InfoLinha, TotalRow, BotoesRow, Button
} from './styles';


const nomesPagamento: Record<string, string> = {
  credito: 'Cartão de crédito',
  debito: 'Cartão de débito',
  pix: 'PIX',
  boleto: 'Boleto',
};

export default function Confirmacao() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) return <Navigate to="/" replace />;

  const { pedidoId, itens, total, pagamento, bandeira, parcelas, valorParcela } = state;

  return (
    <Container>
      <Card>
        <Icone>✅</Icone>
        <Title>Pedido Confirmado!</Title>
        <Subtitle>Obrigado pela compra. Seu pedido foi registrado com sucesso.</Subtitle>

        <Bloco>
          <BlocoTitulo>🛒 Itens do pedido</BlocoTitulo>
          <PedidoNumero>
            Pedido <span>#{pedidoId}</span>
          </PedidoNumero>

          {itens.map((item: any) => (
            <ItemRow key={item.id}>
              <ItemImg src={item.image} alt={item.name} />
              <ItemInfo>
                <p>{item.name}</p>
                <span>
                  {item.quantity} x R$ {Number(item.price).toFixed(2)}
                </span>
              </ItemInfo>
              <ItemPreco>R$ {(item.price * item.quantity).toFixed(2)}</ItemPreco>
            </ItemRow>
          ))}
        </Bloco>

        <Bloco>
          <BlocoTitulo>💳 Pagamento</BlocoTitulo>

          <InfoLinha>
            <span>Forma de pagamento</span>
            <span>{nomesPagamento[pagamento] ?? pagamento}</span>
          </InfoLinha>

          {bandeira && (
            <InfoLinha>
              <span>Bandeira</span>
              <span style={{ textTransform: 'capitalize' }}>{bandeira}</span>
            </InfoLinha>
          )}

          {pagamento === 'credito' && (
            <InfoLinha>
              <span>Parcelamento</span>
              <span>
                {parcelas > 1
                  ? `${parcelas}x de R$ ${Number(valorParcela).toFixed(2)}`
                  : 'À vista'}
              </span>
            </InfoLinha>
          )}

          {pagamento === 'pix' && (
            <InfoLinha>
              <span>Situação</span>
              <span>Aprovação imediata</span>
            </InfoLinha>
          )}

          {pagamento === 'boleto' && (
            <InfoLinha>
              <span>Vencimento</span>
              <span>Em até 3 dias úteis</span>
            </InfoLinha>
          )}

          <InfoLinha>
            <span>Frete</span>
            <span style={{ color: '#16a34a' }}>Grátis</span>
          </InfoLinha>

          <TotalRow>
            <span>Total</span>
            <span>R$ {Number(total).toFixed(2)}</span>
          </TotalRow>
        </Bloco>

        <BotoesRow>
          <Button $secondary onClick={() => navigate('/perfil')}>
            Ver Pedidos
          </Button>
          <Button onClick={() => navigate('/')}>
            Continuar Comprando
          </Button>
        </BotoesRow>
      </Card>
    </Container>
  );
}