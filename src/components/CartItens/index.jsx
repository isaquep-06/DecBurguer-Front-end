// Importando Table para criar a tabela de itens do carrinho
import { Table } from "../Table";

// Importando CartContext para acessar os produtos do carrinho
import { useCart } from "../../hooks/CartContext";

// Formartar preço
import { formatPrice } from "../../utils/FormatedPrice/formatedPrice";

// Importando icon delete
import imgDelete from '/delete.png'

// Importando Styles -> RAIZ
import { ButtonGroup, ProductVoid, ImgProduct, DeleteGroup } from './style'


export function CartItens() {

  const { cartProducts, increaseProduct, decreaseProduct, deleteProduct } = useCart()
  console.log(cartProducts)


  return (
    <Table.Root>
      <Table.Header>
        <Table.Tr>
          <Table.Th></Table.Th>
          <Table.Th>Produto</Table.Th>
          <Table.Th>Preço</Table.Th>
          <Table.Th>Quantidade</Table.Th>
          <Table.Th>Total</Table.Th>
        </Table.Tr>
      </Table.Header>

      <Table.Body>
        {cartProducts?.length ? (
          cartProducts.map(product => (
            <Table.Tr>
              <Table.Td> <ImgProduct src={product.url} /></Table.Td>
              <Table.Td>{product.name} </Table.Td>
              <Table.Td>{formatPrice(product.price)} </Table.Td>
              <Table.Td>
                <ButtonGroup>
                  <button onClick={() => decreaseProduct(product.id)}>-</button>
                  {product.quantity}
                  <button onClick={() => increaseProduct(product.id)}>+</button>
                </ButtonGroup>
              </Table.Td>
              <Table.Td>

                <DeleteGroup>
                  {formatPrice(product.price * product.quantity)}

                  <img src={imgDelete} onClick={() => deleteProduct(product.id)} />
                </DeleteGroup>
              </Table.Td>
            </Table.Tr>
          ))
        ) : (
          <ProductVoid>Carrinho vazio!</ProductVoid>
        )}
      </Table.Body>
    </Table.Root >
  );
}