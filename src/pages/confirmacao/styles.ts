import styled from 'styled-components';

export const Container = styled.div`
  max-width: 650px;
  margin: 40px auto;
  padding: 20px;
`;
 
export const Card = styled.div`
  background: var (--bg-card);
  border-radius: 12px;
  box-shadow: 0 2px 12px var(--shadow);
  padding: 32px;
`;

export const Icone = styled.div`
  font-size: 4rem;
  text-align: center;
  margin-bottom: 8px;
`;

export const Title = styled.h1`
  color: var(--text);
  font-size: 1.8rem;
  text-align: center;
  margin: 0 0 8px 0;
`;

export const Subtitle = styled.p`
  color: var(--text-secondary);
  text-align: center;
  margin: 0 0 28px 0;
`;

export const Bloco = styled.div`
  background: var(--bg);
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 20px;
`;

export const BlocoTitulo = styled.h3`
  font-size: 0.95rem;
  color: #ff6600;
  margin: 0 0 12px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

export const PedidoNumero = styled.p`
  font-size: 0.95rem;
  color: var(--text-secondary);
  margin: 0 0 12px 0;

  span {
    font-weight: 700;
    color: #ff6600;
  }
`;

export const ItemRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid var(--border);

  &:last-of-type {
    border-bottom: none;
  }
`;

export const ItemImg = styled.img`
  width: 48px;
  height: 48px;
  object-fit: contain;
  border-radius: 8px;
  background: #f3f3f3;
  flex-shrink: 0;
`;

export const ItemInfo = styled.div`
  flex: 1;
  min-width: 0;

  p {
    margin: 0;
    font-size: 0.95rem;
    font-weight: 600;
    color: var(--text);
  }

  span {
    font-size: 0.8rem;
    color: var(--text-secondary);
  }
`;

export const ItemPreco = styled.span`
  font-weight: 700;
  color: #ff6600;
  white-space: nowrap;
`;

export const InfoLinha = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 6px 0;
  font-size: 0.95rem;
  color: var(--text-secondary);

  span:last-child {
    color: var(--text);
    font-weight: 600;
  }
`;

export const TotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 2px solid var(--border);
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--text);

  span:last-child {
    color: #ff6600;
  }
`;

export const BotoesRow = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 8px;
`;

export const Button = styled.button<{ $secondary?: boolean }>`
  flex: 1;
  padding: 12px;
  border-radius: 8px;
  border: none;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  background: ${({ $secondary }) => ($secondary ? 'var(--border)' : '#ff6600')};
  color: ${({ $secondary }) => ($secondary ? 'var(--text)' : '#fff')};

  &:hover {
    opacity: 0.9;
  }
`;